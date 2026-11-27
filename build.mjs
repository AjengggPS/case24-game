import {rm,mkdir,cp} from 'node:fs/promises';
const root=new URL('./',import.meta.url);const dist=new URL('dist/',root);
await rm(dist,{recursive:true,force:true});await mkdir(dist,{recursive:true});
for(const name of ['index.html','config.js','src','assets']) await cp(new URL(name,root),new URL(name,dist),{recursive:true});
console.log('Static website ready: dist/');
