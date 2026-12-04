import {readFile, writeFile, mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import sharp from 'sharp';

const work = process.env.CRAWL_DIR || 'migration/crawl';
const archive = 'migration/review';
const pages = JSON.parse(await readFile(work+'/pages.json','utf8'));
const cache = new Map();
const groups = new Map();
const records = [];
const sha = data => createHash('sha256').update(data).digest('hex');
const direct = raw => {
  const u = new URL(raw);
  if(u.hostname==='www.google.com' && u.pathname==='/url') return u.searchParams.get('q') || u.searchParams.get('url') || raw;
  return raw;
};
const allowed = url => ['sites.google.com','drive.google.com','drive.usercontent.google.com','googleusercontent.com'].some(host=>url.hostname===host || url.hostname.endsWith('.'+host));
await mkdir(archive, {recursive:true});

for(const page of pages){
  const item=(type,originalUrl,alt='')=>({sourceUrl:page.url,pageTitle:page.title||null,type,originalUrl,localPath:null,status:'detectado',sha256:null,dimensions:null,alt,notes:null});
  records.push({...item('página',page.url),status:page.error?'error':'recorrida',notes:page.error||null});
  for(const image of page.images || []){
    for(const raw of image.urls){
      let u;
      try {u=new URL(raw,page.url);} catch {continue;}
      if(!/^https?:$/.test(u.protocol)) continue;
      const record=item(image.type,u.href,image.alt);
      if(!records.some(r=>r.sourceUrl===record.sourceUrl && r.originalUrl===record.originalUrl && r.type===record.type)) records.push(record);
      if(allowed(u) && image.type!=='documento incrustado'){
        const key=u.href.replace(/=(?:w\d+(?:-h\d+)?|s\d+)(?:-[a-z]+)?$/, '');
        if(!groups.has(key)) groups.set(key,new Set());
        groups.get(key).add(u.href);
        record.group=key;
      } else record.notes='Referencia externa o incrustada';
    }
  }
  for(const link of page.links || []){
    let u;
    try {u=new URL(direct(link.url));} catch {continue;}
    if(!/^https?:$/.test(u.protocol) || pages.some(p=>p.url===u.href.split('#')[0])) continue;
    if(u.hostname==='www.google.com' && /policies|sites|support/.test(u.pathname)) continue;
    if(records.some(r=>r.sourceUrl===page.url && r.originalUrl===u.href)) continue;
    const isDoc=u.hostname==='drive.google.com' || /\.pdf$/i.test(u.pathname);
    const record={...item(isDoc?'documento':'enlace externo',u.href,link.text),status:'referencia'};
    const id=u.hostname==='drive.google.com' && u.pathname.match(/^\/file\/d\/([\w-]+)/)?.[1];
    if(id){
      record.group='https://drive.google.com/uc?export=download&id='+id;
      groups.set(record.group,new Set([record.group]));
    }
    records.push(record);
  }
}

async function get(url){
  let error;
  for(let i=0;i<2;i++){
    try{
      await new Promise(resolve=>setTimeout(resolve,220*(i+1)));
      const res=await fetch(url,{signal:AbortSignal.timeout(11000)});
      if(!res.ok) throw Error('HTTP '+res.status);
      if(!allowed(new URL(res.url))) throw Error('Destino externo o de autenticación');
      const length=Number(res.headers.get('content-length'));
      if(length>30_000_000) throw Error('Supera el límite de 30 MB');
      const mime=res.headers.get('content-type') || '';
      if(!/^(image\/|application\/(pdf|octet-stream))/.test(mime)) throw Error('Tipo devuelto: '+mime);
      const buffer=Buffer.from(await res.arrayBuffer());
      if(buffer.length>30_000_000) throw Error('Supera el límite de 30 MB');
      if(buffer.subarray(0,5).toString()==='%PDF-') return {buffer,ext:'pdf'};
      const meta=await sharp(buffer,{limitInputPixels:60_000_000}).metadata();
      return {buffer,ext:meta.format==='jpeg'?'jpg':meta.format,dimensions:[meta.width,meta.height]};
    }catch(e){error=e.message;}
  }
  throw Error(error);
}
const tasks=[...groups];
let next=0;
await Promise.all(Array.from({length:3},async()=>{
  while(next<Math.min(tasks.length,150)){
    const [key, urls]=tasks[next++];
    const candidates=[...urls].sort((a,b)=>Number(b.match(/=(?:w|s)(\d+)/)?.[1]||0)-Number(a.match(/=(?:w|s)(\d+)/)?.[1]||0));
    if(/sitesv-images|googleusercontent/.test(key) && candidates.some(url=>url!==key)) candidates.unshift(key+'=w16383');
    let info;
    const errors=[];
    for(const candidate of [...new Set(candidates)].slice(0,4)){
      try {info=await get(candidate);info.downloadUrl=candidate;break;}
      catch(e){errors.push(e.message);}
    }
    if(!info){cache.set(key,{status:'inaccesible',notes:[...new Set(errors)].join('; ')});continue;}
    const sha256=sha(info.buffer);
    const localPath=archive+'/'+sha256+'.'+info.ext;
    await writeFile(localPath,info.buffer);
    cache.set(key,{status:'recuperado / revisión',localPath,sha256,dimensions:info.dimensions||null,
      downloadUrl:info.downloadUrl,notes:'Copia de auditoría fuera de public. Reutilización pendiente de confirmación salvo registro expreso.'});
  }
}));
for(const record of records){
  if(record.group) Object.assign(record,cache.get(record.group)||{status:'pendiente por límite'});
  delete record.group;
}
await writeFile('migration/manifest.json',JSON.stringify(records,null,2));
console.log('Filas',records.length,'variantes agrupadas',groups.size,'archivos únicos',new Set(records.map(r=>r.sha256).filter(Boolean)).size);
