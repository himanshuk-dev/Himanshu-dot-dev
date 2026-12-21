import { withDeploymentPath } from "../common/siteMeta";
import React from 'react';
import V1Nav from './V1Nav';
import {profile,competencies} from '../content/profile';
import {timelineHighlights} from '../content/portfolio';
import {leadership} from '../content/leadership';
import knowledge from '../content/knowledge.json';
import projects from '../content/projectSummaries.json';
import './resumePage.css';
export default function ResumePage(){
 const education=knowledge.find(item=>item.id==='education');
 return <div className="v1-page"><a className="engineering-skip" href="#resume-main">Skip to resume</a><V1Nav/><main className="resume-page" id="resume-main">
 <div className="resume-actions"><button type="button" onClick={()=>window.print()}>Print or save as PDF</button><a href={withDeploymentPath("/v1#v1-work")}>Explore case studies</a></div>
 <header><p className="v1-eyebrow">{profile.designation} · {profile.location}</p><h1>{profile.name}</h1><p>{profile.summary}</p><p><a href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a> · <a href={profile.contact.linkedin}>LinkedIn</a> · <a href={profile.contact.github}>GitHub</a> · <a href="https://himanshu.dev">himanshu.dev</a></p></header>
 <section><h2>Engineering competencies</h2>{competencies.map(item=><p key={item.id}><strong>{item.title}:</strong> {item.skills.join(', ')}</p>)}</section>
 <section><h2>Professional experience</h2>{timelineHighlights.slice(0,5).map(item=><article key={item.company}><h3>{item.role} · {item.company}</h3><p className="resume-date">{item.date}</p><p>{item.description}</p></article>)}</section>
 <section><h2>Technical leadership</h2><ul>{leadership.slice(0,3).map(item=><li key={item.title}><strong>{item.title}:</strong> {item.description}</li>)}</ul></section>
 <section><h2>Selected engineering projects</h2>{['homeai','ctxsplice','remplr'].map(id=><article key={id}><h3><a href={withDeploymentPath(`/v1/projects/${id}`)}>{projects[id].projectName}</a></h3><p>{projects[id].description}</p></article>)}</section>
 {education&&<section><h2>Education and learning</h2><p>{education.text}</p></section>}
 </main></div>;
}
