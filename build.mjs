import {mkdir,copyFile,cp,readdir,writeFile,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
await mkdir('dist/vendor',{recursive:true});
for(const f of ['index.html','portable.js','manifest.webmanifest','icon.svg','drive-config.json']) await copyFile(f,'dist/'+f);
for(const f of ['pdf.min.js','pdf.worker.min.js']) await copyFile('node_modules/pdfjs-dist/build/'+f,'dist/vendor/'+f);
for(const f of ['katex.min.js','katex.min.css']) await copyFile('node_modules/katex/dist/'+f,'dist/vendor/'+f);
await cp('node_modules/katex/dist/fonts','dist/vendor/fonts',{recursive:true});
const walk=async d=>{const a=await readdir(d,{withFileTypes:true});return (await Promise.all(a.map(x=>x.isDirectory()?walk(d+'/'+x.name):[d+'/'+x.name]))).flat()};
const paths=(await walk('dist')).filter(x=>!x.endsWith('/sw.js')).sort();const hash=createHash('sha256');for(const f of paths)hash.update(await readFile(f));const version=hash.digest('hex').slice(0,12);const assets=paths.map(x=>'./'+x.slice(5));
await writeFile('dist/sw.js',`const CACHE='pdfnotes-${version}', ASSETS=${JSON.stringify(assets)};
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('pdfnotes-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 const url=new URL(e.request.url);
 if(url.pathname.endsWith('/drive-config.json')){e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>caches.open(CACHE).then(c=>c.match('./drive-config.json'))));return}
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))));return}
 e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
});`);