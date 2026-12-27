import {build} from 'esbuild'; import fs from 'fs';
const r = await build({entryPoints:['src/main.js'],bundle:true,minify:true,format:'iife',target:'es2020',write:false,legalComments:'none'});
const js = r.outputFiles[0].text.replace(/<\/script/gi,'<\\/script');
let html = fs.readFileSync('src/template.html','utf8');
const L = await import('./lead.mjs');
html = html.replace('<!--LEAD-->', ()=>L.leadHtml('home')+'<script>'+L.LEAD_JS+'</script>').replace('/*CSS*/', ()=>fs.readFileSync('src/style.css','utf8')+L.LEAD_CSS).replace('/*JS*/', ()=>js);
if (process.env.CLEAN === '1') html = html.replace(/href="((?:tours\/|destinations\/)?[a-z-]+)\.html(#[a-z-]+)?"/g, (m, p, h) => p === 'index' ? 'href="./"' : 'href="' + p + (h || '') + '"');
fs.mkdirSync('dist',{recursive:true}); fs.writeFileSync('dist/index.html',html);
console.log('built', (html.length/1024).toFixed(0)+' KB', 'js', (js.length/1024).toFixed(0)+' KB');

await import('./pages.mjs?'+Date.now());
fs.cpSync('static','dist',{recursive:true});
