import { publishedMetrics, metricSentence } from './impact.mjs';
import { composePublicAnswer } from '../assistant/conversation.mjs';
import { buildPublicRecords } from './retrieval.mjs';
import { profile, competencies } from './profile';
import knowledge from './knowledge.json';
import summaries from './projectSummaries.json';

test('only reviewed complete metrics are published and estimates retain scope',()=>{
 const estimate={value:'2 hours/week',label:'review time saved',period:'Synthetic test period',basis:'Owner estimate in a test fixture.',status:'estimate'};
 expect(publishedMetrics({metrics:[{...estimate,status:'draft'},{...estimate,basis:''},estimate]})).toEqual([estimate]);
 expect(metricSentence(estimate)).toMatch(/^Estimated: 2 hours\/week/);
 expect(metricSentence(estimate)).toMatch(/Synthetic test period/);
});
test('one shared reviewed role metric reaches retrieval and answers without mutating knowledge',()=>{
 const before=JSON.stringify(knowledge);
 const metric={value:'4',label:'engineers mentored',period:'Synthetic test period',basis:'Synthetic fixture, not a public professional claim.',status:'confirmed'};
 const records=buildPublicRecords({profile,competencies,knowledge,summaries,professionalImpact:[{id:'experience',company:'Shared Services Canada',url:'/v1#v1-timeline',outcomes:['Mentoring support.'],metrics:[metric]}]});
 const record=records.find(r=>r.id==='experience');
 expect(record.text).toMatch(/4 engineers mentored/);
 expect(composePublicAnswer('What measurable impact?', [record]).answer).toMatch(/4 engineers mentored/);
 expect(JSON.stringify(knowledge)).toBe(before);
});
