import { profile, competencies } from './profile';
import projects from '../project/projectData';
import { validatePublicContent, validateCatalog, validateBackground } from './validate';
import background from './background.json';
import summaries from './projectSummaries.json';
import experience from './experience.json';
import { featuredProjectKeys } from './portfolio';
import { getProjectRecord } from './projects';
import { buildPublicRecords } from './retrieval.mjs';
import knowledge from './knowledge.json';

test('public presentation content has valid evidence references and required fields', () => {
  expect(validatePublicContent(profile, competencies, projects)).toEqual([]);
});
test('content validation rejects broken evidence, duplicate identities and unsafe links', () => {
  const invalid = { ...profile, resume: { ...profile.resume, url: 'javascript:alert(1)' } };
  const entries = [competencies[0], { ...competencies[0], project: 'missing' }];
  expect(validatePublicContent(invalid, entries, projects)).toEqual(expect.arrayContaining([
    'Invalid or duplicate competency: software', 'Unknown evidence project: missing', 'Public external links must use HTTPS',
  ]));
});

test('every case study has centralized title and summary', () => {
  for (const project of Object.values(projects)) {
    expect(typeof project.projectName).toBe('string');
    expect(project.projectName.length).toBeGreaterThan(0);
    expect(typeof project.description).toBe('string');
  }
});

test('catalog references are complete and detail modules do not override shared facts', () => {
  expect(validateCatalog(summaries, experience, featuredProjectKeys)).toEqual([]);
  expect(Object.keys(projects).sort()).toEqual(Object.keys(summaries).sort());
  for (const [id, detail] of Object.entries(projects)) {
    const canonical = getProjectRecord(id);
    for (const field of ['id', 'projectName', 'description', 'role', 'timeline', 'techStack']) {
      expect(detail[field]).toBe(canonical[field]);
    }
  }
});

test('content validation catches broken employment joins and featured ordering mistakes', () => {
  const invalid = { ...summaries, beyondsnack: { ...summaries.beyondsnack, experienceId: 'missing', role: 'Duplicated title' } };
  expect(validateCatalog(invalid, experience, ['missing', 'missing'])).toEqual(expect.arrayContaining([
    'Unknown employment: missing', 'beyondsnack duplicates employment facts', 'Duplicate featured project', 'Unknown featured project: missing',
  ]));
});

test('changing an employment fact propagates into retrieval without editing curated prose', () => {
  const changed = experience.map(role => role.id === 'beyondsnack' ? { ...role, role: 'Synthetic fixture title' } : role);
  const records = buildPublicRecords({ profile, competencies, summaries, knowledge, experience: changed });
  expect(records.find(record => record.id === 'beyondsnack').answer.intro).toMatch(/Synthetic fixture title/);
  expect(getProjectRecord('beyondsnack').role).toBe(experience.find(role => role.id === 'beyondsnack').role);
});

test('background records require complete periods and unique identities', () => {
  expect(validateBackground(background)).toEqual([]);
  const invalid = {
    ...background,
    education: [{ ...background.education[0], id: background.certifications[0].id, period: '' }],
  };
  expect(validateBackground(invalid)).toEqual(expect.arrayContaining([
    'Invalid or duplicate background ID: aws-ai-practitioner',
    'aws-ai-practitioner.period is required',
  ]));
});
