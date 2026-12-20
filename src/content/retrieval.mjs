export function buildPublicRecords({profile,competencies,knowledge,summaries}) {
 const known=new Set(knowledge.map(record=>record.id));
 return [
  {id:'profile',title:'Professional profile',url:'/v1#v1-hero',text:`${profile.name}. ${profile.designation}. ${profile.summary} Contact: ${profile.contact.email}, ${profile.contact.linkedin}`},
  ...knowledge,
  ...Object.entries(summaries).filter(([id])=>!known.has(id)).map(([id,project])=>({id,title:project.projectName,url:`/v1/projects/${id}`,text:project.description})),
  ...competencies.map(c=>({id:c.id,title:c.title,url:`/v1/projects/${c.project}`,text:`${c.description} Demonstrated technologies: ${c.skills.join(', ')}. Evidence: ${c.evidence}.`}))
 ];
}
export function searchRecords(records,query,mode='chat') {
 if(mode==='recruiter')return records;
 if(/\b(skills|competencies|technologies|tech stack)\b/i.test(query))return ['software','ai','platform','devex'].map(id=>records.find(r=>r.id===id)).filter(Boolean);
 if(/\b(who is|introduce|background|professional summary)\b/i.test(query))return ['profile','experience'].map(id=>records.find(r=>r.id===id)).filter(Boolean);
 if(/\b(projects|portfolio overview)\b/i.test(query))return ['portfolio-ai','homeai','ctxsplice','remplr'].map(id=>records.find(r=>r.id===id)).filter(Boolean);
 const stop=new Set(['what','does','have','with','about','tell','himanshu','the','and','for','his','are']);
 const terms=[...new Set(query.toLowerCase().match(/[a-z0-9]+/g)||[])].filter(t=>t.length>2&&!stop.has(t));
 return records.map(r=>({r,score:terms.reduce((sum,term)=>sum+Number((r.title+' '+r.text).toLowerCase().includes(term)),0)})).filter(x=>x.score).sort((a,b)=>b.score-a.score).slice(0,4).map(x=>x.r);
}
