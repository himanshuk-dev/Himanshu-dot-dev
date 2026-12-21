import { profile, competencies } from './profile';
import projects from '../project/projectData';
import { validatePublicContent } from './validate';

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
