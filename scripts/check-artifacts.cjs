const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(process.env.BUILD_PATH||'build');
let files=0;const failures=[];
function walk(dir){for(const item of fs.readdirSync(dir)){const file=path.join(dir,item);if(fs.statSync(file).isDirectory())walk(file);else{files++;if(item.startsWith('.env')||item.endsWith('.map'))failures.push(path.relative(root,file));if(item.endsWith('.html')){const html=fs.readFileSync(file,'utf8');for(const match of html.matchAll(/(?:src|href)="(\/[^"#?]*)/g)){const prefix=new URL(process.env.PUBLIC_URL||'/', 'https://portfolio.invalid').pathname.replace(/\/$/,'');const asset=match[1].startsWith(prefix+'/')?match[1].slice(prefix.length):match[1];if(asset.startsWith('/static/')&&!fs.existsSync(path.join(root,asset.slice(1))))failures.push('Missing asset '+asset);}}}}}
walk(root);
for(const file of ['index.html','sitemap.xml','robots.txt','v1/assistant/index.html','v1/resume/index.html','404.html','.nojekyll'])if(!fs.existsSync(path.join(root,file)))failures.push('Missing '+file);
console.log(JSON.stringify({filesChecked:files,failures},null,2));if(failures.length)process.exitCode=1;
