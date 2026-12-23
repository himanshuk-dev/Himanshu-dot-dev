import summaries from './projectSummaries.json';
import experience from './experience.json';

// A project may reference an employment record instead of repeating its title/date.
export function getProjectRecord(id) {
  if (!Object.prototype.hasOwnProperty.call(summaries, id)) return null;
  const project = summaries[id];
  const employment = experience.find(item => item.id === project.experienceId);
  return {
    ...project,
    ...(employment ? { role: employment.role, timeline: employment.date } : {}),
  };
}

export const projectRecords = Object.keys(summaries).map(getProjectRecord);
