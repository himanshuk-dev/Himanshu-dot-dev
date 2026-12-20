// Distinguish the shipped runtime dependency graph from CRA/test tooling.
// This is advisory matching, not a proof of exploitability or overall security.
const {spawnSync}=require('node:child_process');
const semver=require('semver');
const manifest=require('../package.json');
const packages=require('../package-lock.json').packages;
const roots=Object.keys(manifest.dependencies).filter(name=>name!=='react-scripts'&&!name.startsWith('@testing-library/'));
const seen=new Set();
function resolve(from,name){let base=from;while(base){const key=`${base}/node_modules/${name}`;if(packages[key])return key;const cut=base.lastIndexOf('/node_modules/');if(cut<0)break;base=base.slice(0,cut);}return packages[`node_modules/${name}`]?`node_modules/${name}`:null;}
function walk(key){if(!key||seen.has(key))return;seen.add(key);for(const name of Object.keys(packages[key]?.dependencies||{}))walk(resolve(key,name));}
for(const name of roots)walk(`node_modules/${name}`);
const result=spawnSync('npm',['audit','--json'],{encoding:'utf8',maxBuffer:10*1024*1024});
let audit;try{audit=JSON.parse(result.stdout);}catch{console.error('Dependency audit could not complete');process.exit(1);}
if(!audit.metadata){console.error('Dependency audit did not return a report');process.exit(1);}
const matches=[];
for(const [name,issue]of Object.entries(audit.vulnerabilities||{}))for(const key of seen){if((key===`node_modules/${name}`||key.endsWith(`/node_modules/${name}`))&&semver.satisfies(packages[key].version,issue.range))matches.push({name,version:packages[key].version,severity:issue.severity});}
console.log(JSON.stringify({allDependencyAdvisories:audit.metadata.vulnerabilities,browserRuntimeMatches:matches},null,2));
if(matches.length)process.exitCode=1;
