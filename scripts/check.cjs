
const fs=require('node:fs'),read=f=>fs.readFileSync(f,'utf8'),files=fs.readdirSync('.').filter(f=>f.endsWith('.html')),map=read('sitemap.xml'),issues=[];
for(const f of files){
let h=read(f);
for(let m of h.matchAll(/(?:href|src)="([^"]+)"/g)){
let u=m[1].replace(/^https:\/\/www.pcbmold.com\//,'/');
if(/^[a-z]+:|^\/\//i.test(u))continue;
let [path,hash]=u.split('#'),file=path.split('?')[0].replace(/^\//,'')||(u.startsWith('/')?'index.html':f);
if(!fs.existsSync(file)||hash&&file.endsWith('.html')&&!read(file).includes('id="'+hash+'"'))issues.push(f+' '+u);
}
for(let m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))JSON.parse(m[1]);
if(!['404.html','thanks.html'].includes(f)&&!map.includes('/'+(f==='index.html'?'':f)+'</loc>'))issues.push('sitemap '+f)
}
console.log(files.length,'pages',issues.length,'issues',issues.slice(0,15));
if(issues.length)process.exitCode=1;

