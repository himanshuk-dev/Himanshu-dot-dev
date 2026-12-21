import {useEffect} from 'react';
import {useLocation} from 'react-router';
import {profile} from '../content/profile';
import projects from '../content/projectSummaries.json';
export default function SiteMetadata(){
 const location=useLocation();
 const pathname=location.pathname.replace(/\/+$/,'') || '/';
 useEffect(()=>{
  const key=pathname.match(/^\/v[01]\/projects\/([^/]+)\/?$/)?.[1];
  const project=key&&Object.prototype.hasOwnProperty.call(projects,key)?projects[key]:null;
  const assistant=pathname==='/v1/assistant';
  const resume=pathname==='/v1/resume';
  const home=['/','/v1','/v0'].includes(pathname);
  const known=home||assistant||resume||project||/^\/v0\/(about|projects|services|blog|resume\/(full-stack|front-end|back-end))\/?$/.test(pathname);
  const title=resume?`Resume | ${profile.name}`:project?`${project.projectName} | Engineering Case Study | ${profile.name}`:assistant?`Ask Himanshu AI | ${profile.name}`:known?`${profile.name} | Software Engineer`:`Page not found | ${profile.name}`;
  const description=project?.description||(assistant?'Explore published professional evidence with a read-only browser agent and optional local AI.':profile.summary);
  const canonical=project?`/v1/projects/${key}`:home?'/v1':pathname;
  document.title=title;
  const set=(selector,value)=>document.querySelector(selector)?.setAttribute('content',value);
  set('meta[name="description"]',description);
  ['og:title','twitter:title'].forEach(name=>set(`meta[${name.startsWith('og:')?'property':'name'}="${name}"]`,title));
  ['og:description','twitter:description'].forEach(name=>set(`meta[${name.startsWith('og:')?'property':'name'}="${name}"]`,description));
  set('meta[property="og:url"]',`https://himanshu.dev${canonical}`);
  let canonicalLink=document.querySelector('link[rel="canonical"]');
  if(!canonicalLink){canonicalLink=document.createElement('link');canonicalLink.rel='canonical';document.head.appendChild(canonicalLink);}
  canonicalLink.href=`https://himanshu.dev${canonical}`;
  let robots=document.querySelector('meta[name="robots"]');
  if(!robots){robots=document.createElement('meta');robots.name='robots';document.head.appendChild(robots);}
  robots.content=known&&!pathname.startsWith('/v0')?'index,follow':'noindex,follow';
  let schema=document.getElementById('portfolio-schema');
  if(!schema){schema=document.createElement('script');schema.id='portfolio-schema';schema.type='application/ld+json';document.head.appendChild(schema);}
  schema.textContent=JSON.stringify({'@context':'https://schema.org','@type':project?'CreativeWork':home?'Person':'WebPage',name:home?profile.name:title,description,url:`https://himanshu.dev${canonical}`});
 },[pathname]);
 return null;
}
