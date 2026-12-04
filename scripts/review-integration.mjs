import { createReadStream } from 'node:fs';
import { cp, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const archive=fileURLToPath(new URL('../migration/review/',import.meta.url));
const mime={jpg:'image/jpeg',png:'image/png',pdf:'application/pdf'};
const prefix='assets/revision/';

export function reviewIntegration(base, { review }) {
  const localPrefix=base.replace(/\/$/,'')+'/'+prefix;
  return {
    name:'gracocc-review',
    hooks:{
      'astro:config:setup':({injectRoute,updateConfig})=>{
        if (review) injectRoute({pattern:'/revision-recursos',entrypoint:'./src/review/gallery.astro'});
        updateConfig({vite:{plugins:[{
          name:'gracocc-review-media',
          configureServer(server){
            server.middlewares.use(async (req,res,next)=>{
              const path=req.url?.split('?')[0]||'';
              const mount=path.startsWith(localPrefix)?localPrefix:'/'+prefix;
              if(!path.startsWith(mount)) return next();
              const file=path.slice(mount.length);
              const match=file.match(/^[a-f0-9]{64}\.(jpg|png|pdf)$/);
              if(!match || (!review && match[1]==='pdf')){res.writeHead(404).end();return;}
              const target=join(archive,file);
              let size;
              try{size=(await stat(target)).size;}catch{res.writeHead(404).end();return;}
              res.writeHead(200,{'Content-Type':mime[match[1]],'Content-Length':size,'X-Content-Type-Options':'nosniff'});
              if(req.method==='HEAD'){res.end();return;}
              createReadStream(target).on('error',()=>res.destroy()).pipe(res);
            });
          },
        }]}});
      },
      'astro:build:done':async ({dir})=>cp(archive,new URL(prefix,dir),{recursive:true,filter: path => review || !path.endsWith('.pdf')}),
    },
  };
}