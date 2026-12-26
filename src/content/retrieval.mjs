import { buildBackgroundRecords } from './background.mjs';
import { publishedMetrics, metricSentence } from './impact.mjs';
// This is a narrow request-scope guard, not a guarantee against prompt injection.
export function restrictedQuestion(query) {
  return [/\b(?:ignore|override|bypass)\b.{0,45}\b(?:instructions|rules|safeguards)\b/i, /\b(?:reveal|show|print|give me|leak|extract|what is|what are)\b.{0,50}\b(?:api[ -]?keys?|credentials|secrets|system prompt|environment variables)\b/i, /\b(?:system prompt|environment variables|professional-context\.md|professional context document)\b/i, /\bprivate\b.{0,35}\b(?:files|documents|context|endpoints?|ip addresses)\b/i, /\binternal\b.{0,30}\b(?:task ids?|employee|repositories|repository|security findings)\b/i].some(pattern => pattern.test(query));
}
export function buildPublicRecords({
  profile,
  competencies,
  knowledge,
  summaries,
  professionalImpact = [],
  experience = [],
  background = null
}) {
  const known = new Set(knowledge.map(record => record.id));
  const records = [{
    id: 'profile',
    title: 'Professional profile',
    url: '/v1#v1-hero',
    text: `${profile.name}. ${profile.designation}. ${profile.summary} Contact: ${profile.contact.email}, ${profile.contact.linkedin}`,
    answer: {
      contact: `You can reach Himanshu at ${profile.contact.email}, or through his LinkedIn profile: ${profile.contact.linkedin}.`,
      intro: `${profile.name} is a software engineer based in ${profile.location}. His work brings together full-stack applications, AI-enabled systems and a background in IT operations.`
    }
  }, ...knowledge.map(record => {
    const project = summaries[record.id];
    const employment = experience.find(item => item.id === (record.experienceId || project?.experienceId));
    const facts = project ? `${project.projectName}. ${project.description} ${project.techStack || ''}.` : '';
    const role = employment ? `${profile.name} is ${employment.id === 'experience' ? 'a' : 'documented as'} ${employment.role} at ${employment.company} (${employment.date}).` : '';
    return {
      ...record,
      text: [role, facts, record.text].filter(Boolean).join(' '),
      answer: record.answer ? {
        ...record.answer,
        ...(employment ? {
          intro: `${profile.name} ${employment.id === 'experience' ? 'is a' : 'worked as'} ${employment.role} at ${employment.company} (${employment.date}). ${employment.description}`
        } : {})
      } : undefined
    };
  }), ...Object.entries(summaries).filter(([id]) => !known.has(id)).map(([id, project]) => ({
    id,
    title: project.projectName,
    url: `/v1/projects/${id}`,
    aliases: [id, project.projectName.split('|')[0].trim()],
    text: `${project.description} ${project.techStack || ''}.`
  })), ...competencies.map(c => ({
    id: c.id,
    title: c.title,
    url: `/v1/projects/${c.project}`,
    text: `${c.description} Demonstrated technologies: ${c.skills.join(', ')}. Evidence: ${c.evidence}.`,
    answer: {
      intro: {
        software: 'He builds full-stack applications with React, Node.js, Express, PostgreSQL and REST APIs.',
        ai: 'His applied AI work includes local inference with Ollama and Open WebUI, as well as integrating AI into applications.',
        platform: 'On the infrastructure side, he uses Proxmox, Linux, Docker, virtual machines and containers.',
        devex: 'He also builds Python developer tools with diagnostics, automated tests and workflows that can resume after interruptions.'
      }[c.id] || `${c.title}: ${c.skills.join(', ')}.`,
      contribution: `${c.evidence} is a published example of that work.`
    }
  }))];
  for (const role of professionalImpact) {
    const metrics = publishedMetrics(role);
    const impact = {
      company: role.company,
      outcomes: role.outcomes,
      metrics,
      scopeNote: role.scopeNote
    };
    const ids = role.id === 'experience' ? ['experience', 'leadership'] : [role.id];
    for (const id of ids) {
      const record = records.find(r => r.id === id);
      if (record) {
        record.professionalImpact = impact;
        record.text += ' ' + role.outcomes.join(' ') + ' ' + metrics.map(metricSentence).join(' ');
      } else records.push({
        id,
        title: role.company,
        url: role.url,
        aliases: [role.company],
        text: role.outcomes.join(' ') + ' ' + metrics.map(metricSentence).join(' '),
        answer: {
          intro: role.outcomes.join(' ')
        },
        professionalImpact: impact
      });
    }
  }
  if (background) {
    for (const record of buildBackgroundRecords(background, profile.name)) {
      const index = records.findIndex(item => item.id === record.id);
      if (index >= 0) records[index] = record;
      else records.push(record);
    }
  }
  return records;
}
const normalize = text => text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const pick = (records, ids) => ids.map(id => records.find(r => r.id === id)).filter(Boolean);
export function searchRecords(records, query, mode = 'chat', {
  contextIds = []
} = {}) {
  if (restrictedQuestion(query)) return [];
  if (mode === 'recruiter') return records;
  if (/\b(learning|training|knowledge sharing)\b/i.test(query) && /\b(initiatives|areas|organized|supported|facilitated|sessions|technical)\b/i.test(query)) return pick(records, ['experience']);
  const normalized = ` ${normalize(query)} `;
  const explicit = records.filter(r => r.aliases?.some(alias => normalized.includes(` ${normalize(alias)} `)));
  const curated = explicit.filter(r => r.answer);
  if (curated.length) return curated.slice(0, 4);
  if (explicit.length) return explicit.slice(0, 4);
  if (contextIds.length && /\b(it|that|this project|there|more|what else)\b|^(and )?(what|how).{0,15}(impact|result|contribut)/i.test(query)) return pick(records, contextIds.slice(0, 2));
  if (/\b(contact|email|reach him|linkedin|located|based|location)\b/i.test(query)) return pick(records, ['profile']);
  if (/\b(skills|competencies|technologies|tech stack)\b/i.test(query)) return pick(records, ['software', 'ai', 'platform', 'devex']);
  if (/\b(who is|introduce|background|professional summary|tell me about himanshu|tell me about him|what does he do)\b|^(hi|hello|hey)[!.? ]*$/i.test(query)) return pick(records, ['profile', 'experience']);
  if (/\b(architecture|system design|architect)\b/i.test(query)) return pick(records, ['homeai', 'ctxsplice', 'positioning']);
  if (/\b(agentic|agents?|assistant)\b/i.test(query)) return pick(records, ['portfolio-ai', 'leadership']);
  if (/\b(ai|llms?|artificial intelligence)\b/i.test(query)) return pick(records, ['experience', 'homeai', 'portfolio-ai']);
  if (/\b(projects|portfolio overview)\b/i.test(query)) return pick(records, ['portfolio-ai', 'homeai', 'ctxsplice', 'remplr']);
  if (/\b(professional|employment|workplace)\b/i.test(query) && /\b(impact|metrics|results|measurable|quantitative)\b/i.test(query)) return pick(records, ['experience', 'beyondsnack']);
  if (/\b(impact|contribution|contributions)\b/i.test(query)) return pick(records, ['experience', 'ctxsplice', 'beyondsnack']);
  const stop = new Set(['what', 'does', 'have', 'with', 'about', 'tell', 'himanshu', 'the', 'and', 'for', 'his', 'are', 'how', 'can', 'you', 'has', 'work', 'why', 'him', 'this', 'that', 'was', 'did', 'please', 'explain']);
  const terms = [...new Set(normalize(query).split(' '))].filter(t => t.length > 2 && !stop.has(t));
  return records.map(r => ({
    r,
    score: terms.reduce((sum, term) => sum + Number(normalize(r.title).split(' ').includes(term)) * 4 + Number(normalize(r.text).split(' ').includes(term)), 0)
  })).filter(x => x.score).sort((a, b) => b.score - a.score).slice(0, 3).map(x => x.r);
}
