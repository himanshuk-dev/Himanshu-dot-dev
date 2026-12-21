const fs = require('node:fs');
const path = require('node:path');
const {profile} = require('../src/content/profile.json');
const projects = require('../src/content/projectSummaries.json');
const base = 'https://himanshu.dev';
const escape = value => String(value).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function generatePages(root) {
 const template=fs.readFileSync(path.join(root,'index.html'),'utf8');
 const pages=[{route:'/v1/resume',title:`Resume | ${profile.name}`,description:profile.summary,type:'WebPage'},{route:'/v1',title:`${profile.name} | Software Engineer`,description:profile.summary,type:'Person'},
 {route:'/v1/assistant',title:`Ask Himanshu AI | ${profile.name}`,description:'Explore published professional evidence with a read-only browser agent and optional local AI.',type:'WebPage'},
 ...Object.entries(projects).map(([key,p])=>({route:`/v1/projects/${key}`,title:`${p.projectName} | Engineering Case Study | ${profile.name}`,description:p.description,type:'CreativeWork'}))];
 const home=pages.find(page=>page.route==='/v1');
 const render=page=>{
  let html=template.replace(/<title>[^<]*<\/title>/,`<title>${escape(page.title)}</title>`);
  for(const [selector,value]of [['name="description"',page.description],['property="og:title"',page.title],['property="og:description"',page.description],['property="og:url"',base+page.route],['name="twitter:title"',page.title],['name="twitter:description"',page.description]]) {
   const pattern=new RegExp(`(<meta\\b[^>]*${selector}[^>]*content=")[^"]*(")`);
   html=html.replace(pattern,(_,start,end)=>start+escape(value)+end);
  }
  html=html.replace(/(<link[^>]*rel="canonical"[^>]*href=")[^"]*(")/,(_,start,end)=>start+base+page.route+end);
  const data={'@context':'https://schema.org','@type':page.type,name:page.title,description:page.description,url:base+page.route};
  if(page.type==='Person')Object.assign(data,{name:profile.name,jobTitle:profile.designation,sameAs:[profile.contact.github,profile.contact.linkedin]});
  return html.replace('</head>',`<script id="portfolio-schema" type="application/ld+json">${JSON.stringify(data).replace(/</g,'\\u003c')}</script></head>`);
 };
 fs.writeFileSync(path.join(root,'index.html'),render(home));
 // Pages serves known routes as directories; retain legacy deep links too.
 const legacy=['/v0','/v0/about','/v0/projects','/v0/services','/v0/blog','/v0/resume/full-stack','/v0/resume/front-end','/v0/resume/back-end',...Object.keys(projects).map(key=>`/v0/projects/${key}`)];
 const fallback=template.replace('</head>','<meta name="robots" content="noindex,follow"></head>');
 fs.writeFileSync(path.join(root,'404.html'),fallback);
 fs.writeFileSync(path.join(root,'.nojekyll'),'');
 for(const route of legacy){const dir=path.join(root,route.slice(1));fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),fallback);}

 for(const page of pages){const dir=path.join(root,page.route.slice(1));fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),render(page));}
 fs.writeFileSync(path.join(root,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(p=>`<url><loc>${base}${p.route}</loc></url>`).join('')+'</urlset>\n');
 fs.writeFileSync(path.join(root,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
 return pages.length;
}
module.exports={generatePages};
