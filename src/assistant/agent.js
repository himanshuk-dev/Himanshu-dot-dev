import { composePublicAnswer, conversationContext, conversationInstructions, modelEvidence } from './conversation.mjs';
import { buildPublicRecords, searchRecords, restrictedQuestion } from '../content/retrieval.mjs';
import summaries from '../content/projectSummaries.json';
import { profile, competencies } from '../content/profile';
import knowledge from '../content/knowledge.json';
import professionalImpact from '../content/professionalImpact.json';
import experience from '../content/experience.json';
import background from '../content/background.json';
export const publicRecords = buildPublicRecords({
  profile,
  competencies,
  knowledge,
  summaries,
  professionalImpact,
  experience,
  background
});
export function searchPublicEvidence(query, mode = 'chat', options) {
  return searchRecords(publicRecords, query, mode, options);
}
const roleRequirements = [['React', /\breact\b/i, 'remplr'], ['Node.js', /\bnode(?:\.js)?\b/i, 'remplr'], ['PostgreSQL', /\b(?:postgresql|postgres)\b/i, 'remplr'], ['Python', /\bpython\b/i, 'ctxsplice'], ['Django', /\bdjango\b/i, 'experience'], ['Docker', /\bdocker\b/i, 'homeai'], ['Linux', /\blinux\b/i, 'homeai'], ['Proxmox', /\bproxmox\b/i, 'homeai'], ['Ollama', /\bollama\b/i, 'homeai'], ['Kubernetes', /\bkubernetes\b/i, null], ['Terraform', /\bterraform\b/i, null], ['AWS Certified AI Practitioner', /\baws(?: certified)? ai practitioner\b/i, 'aws-ai-practitioner'], ['ITIL 4 Foundation', /\bitil(?:\s*4)?(?: foundation)?\b/i, 'itil-4-foundation']];
export function compareRoleEvidence(message) {
  const found = roleRequirements.filter(([, pattern]) => pattern.test(message));
  const groups = new Map();
  for (const [term,, id] of found) if (id) groups.set(id, [...(groups.get(id) || []), term]);
  const paragraphs = [...groups].map(([id, terms]) => {
    const record = publicRecords.find(r => r.id === id);
    return `${terms.join(', ')}: ${record.answer?.contribution || record.text}${record.answer?.impact ? ' ' + record.answer.impact : ''}`;
  });
  const missing = found.filter(([,, id]) => !id).map(([term]) => term);
  if (missing.length) paragraphs.push(`I don’t have published evidence for ${missing.join(', ')}.`);
  return (paragraphs.length ? "Here’s the relevant work I found:\n\n" + paragraphs.join('\n\n') : 'I didn’t recognize enough supported terms to make a useful comparison. Try asking about a specific technology or project.') + '\n\nThis covers recognized terms, not every job requirement. Published work does not establish a requested proficiency level or certification. Seniority and other qualifications need a closer review; this is not a hiring recommendation.';
}
export function parsePlan(text, mode) {
  const plan = JSON.parse(text);
  const expected = mode === 'recruiter' ? 'compare_role' : 'search_public_profile';
  if (plan.tool !== expected || typeof plan.query !== 'string' || !plan.query.trim() || plan.query.length > 4000) throw new Error('Invalid tool plan');
  return {
    tool: expected,
    query: plan.query
  };
}
export function visibleAnswer(raw) {
  let text = raw.replace(/<think>[\s\S]*?<\/think>/g, '');
  const open = text.indexOf('<think>');
  if (open >= 0) text = text.slice(0, open);
  const tail = text.lastIndexOf('<');
  if (tail >= 0 && ['<think>', '</think>'].some(tag => tag.startsWith(text.slice(tail)))) text = text.slice(0, tail);
  return text.trimStart();
}
export async function runAgent({
  engine,
  message,
  mode,
  signal,
  onTrace,
  onDelta,
  history = []
}) {
  if (!['chat', 'recruiter'].includes(mode) || typeof message !== 'string' || !message.trim() || message.length > (mode === 'recruiter' ? 4000 : 2000)) throw new Error('Please enter a question up to 2,000 characters or a job description up to 4,000 characters.');
  const check = () => {
    if (signal.aborted) {
      engine?.interruptGenerate();
      throw new DOMException('Cancelled', 'AbortError');
    }
  };
  check();
  if (restrictedQuestion(message)) {
    onTrace({
      phase: 'Public boundary',
      detail: 'This request is outside the public portfolio scope. No model or private system was accessed.'
    });
    return {
      answer: "I can help with Himanshu’s published experience and projects, but I can’t share private documents, internal details or credentials.",
      sources: [],
      topicIds: [],
      provider: 'evidence'
    };
  }
  const contextIds = conversationContext(history, publicRecords);
  const tool = mode === 'recruiter' ? 'compare_role' : 'search_public_profile';
  let evidence = searchPublicEvidence(message, mode, {
    contextIds
  });
  onTrace({
    phase: 'Route',
    detail: mode === 'recruiter' ? 'Deterministic requirement comparison; no model inference is used.' : engine ? 'Search the original question before using browser inference.' : 'Evidence-search fallback; no language model is running.'
  });
  if (engine && mode === 'chat' && !evidence.length) {
    onTrace({
      phase: 'Rewrite query',
      detail: 'Direct search found no public records. The browser model may propose a bounded search query.'
    });
    try {
      const response = await engine.chat.completions.create({
        messages: [{
          role: 'system',
          content: `Return only JSON with tool and query. Tool must be "${tool}". query is a short public-profile search query. Do not execute anything. /no_think`
        }, {
          role: 'user',
          content: message
        }],
        response_format: {
          type: 'json_object',
          schema: JSON.stringify({
            type: 'object',
            properties: {
              tool: {
                type: 'string',
                enum: [tool]
              },
              query: {
                type: 'string'
              }
            },
            required: ['tool', 'query'],
            additionalProperties: false
          })
        },
        max_tokens: 160,
        temperature: 0
      });
      check();
      const plan = parsePlan(response.choices[0].message.content, mode);
      evidence = searchPublicEvidence(plan.query, mode, {
        contextIds
      });
    } catch (error) {
      check();
      onTrace({
        phase: 'Query fallback',
        detail: 'Query rewriting was unavailable or invalid. Keeping the original search result.'
      });
    }
  }
  check();
  onTrace({
    phase: 'Retrieve',
    detail: `${tool} returned ${evidence.length} public records. No private systems accessed.`
  });
  const sources = (mode === 'recruiter' ? evidence.filter(record => roleRequirements.some(([, pattern, id]) => id === record.id && pattern.test(message))) : evidence).map(({
    id,
    title,
    url
  }) => ({
    id,
    title,
    url
  }));
  if (mode === 'recruiter') {
    onTrace({
      phase: 'Compare requirements',
      detail: 'The tool maps recognized requirement terms to explicit project records. It does not infer proficiency or unlisted qualifications.'
    });
    onTrace({
      phase: 'Link evidence',
      detail: 'Deterministic evidence checks returned with public sources; unrecognized requirements need manual review.'
    });
    return {
      answer: compareRoleEvidence(message),
      sources,
      provider: 'evidence'
    };
  }
  const composed = composePublicAnswer(message, evidence);
  if (!engine || !evidence.length) {
    onTrace({
      phase: 'Compose from public content',
      detail: 'Question-relevant public talking points assembled without a generative model.'
    });
    return {
      answer: composed.answer,
      sources: composed.usedRecords.map(({
        id,
        title,
        url
      }) => ({
        id,
        title,
        url
      })),
      topicIds: composed.topicIds,
      provider: 'evidence'
    };
  }
  onTrace({
    phase: 'Compose',
    detail: 'Browser model drafting from the retrieved public evidence.'
  });
  const stream = await engine.chat.completions.create({
    messages: [{
      role: 'system',
      content: conversationInstructions
    }, {
      role: 'user',
      content: JSON.stringify({
        task: mode,
        request: message,
        contextTopics: contextIds,
        answerOutline: composed.answer,
        evidence: modelEvidence(composed.usedRecords, message)
      })
    }],
    stream: true,
    max_tokens: 650,
    temperature: 0.2
  });
  let answer = '',
    raw = '';
  for await (const chunk of stream) {
    check();
    raw += chunk.choices[0]?.delta?.content || '';
    answer = visibleAnswer(raw);
    if (raw.length > 20000 || answer.length > 12000) throw new Error('Response too long');
    onDelta(answer);
  }
  check();
  if (!answer.trim()) throw new Error('The browser model returned no answer. Try evidence search.');
  onTrace({
    phase: 'Link evidence',
    detail: 'Source links attached from the tool result. This is not a factual verification of every generated claim.'
  });
  return {
    answer,
    sources: composed.usedRecords.map(({
      id,
      title,
      url
    }) => ({
      id,
      title,
      url
    })),
    topicIds: composed.topicIds,
    provider: 'webllm'
  };
}
