import {readFile, mkdir, copyFile} from 'node:fs/promises';
import sharp from 'sharp';

const approved = JSON.parse(await readFile('migration/approved-assets.json','utf8'));
const manifest = JSON.parse(await readFile('migration/manifest.json','utf8'));
await mkdir('public/assets/images',{recursive:true});
for(const {sha256,name} of approved){
  if(!/^[a-z0-9-]+$/.test(name)) throw Error('Nombre inválido: '+name);
  const record=manifest.find(item=>item.sha256===sha256 && item.dimensions);
  if(!record) throw Error('Recurso no inventariado: '+sha256);
  const path='public/assets/images/'+name;
  await copyFile(record.localPath,path+'.'+record.localPath.split('.').at(-1));
  for(const width of [480,960,1440]){
    await sharp(record.localPath).rotate().resize({width,withoutEnlargement:true}).webp({quality:84}).toFile(path+'-'+width+'.webp');
  }
}