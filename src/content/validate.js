// Dependency-free checks shared by content tests and future index generation.
export function validatePublicContent(profile, competencies, projects) {
  const errors = [];
  for (const key of ['name', 'designation', 'location', 'summary']) {
    if (typeof profile[key] !== 'string' || !profile[key].trim()) errors.push(`profile.${key} is required`);
  }
  if (!Array.isArray(profile.headline) || profile.headline.length !== 3 || profile.headline.some(x => typeof x !== 'string' || !x.trim())) errors.push('profile.headline needs three lines');
  const ids = new Set();
  for (const item of competencies) {
    if (!item.id || ids.has(item.id)) errors.push(`Invalid or duplicate competency: ${item.id}`);
    ids.add(item.id);
    for (const key of ['title', 'description', 'evidence']) if (typeof item[key] !== 'string' || !item[key].trim()) errors.push(`${item.id}.${key} is required`);
    if (!Object.prototype.hasOwnProperty.call(projects,item.project)) errors.push(`Unknown evidence project: ${item.project}`);
    if (!Array.isArray(item.skills) || !item.skills.length || item.skills.some(x => typeof x !== 'string' || !x.trim())) errors.push(`${item.id} needs skills`);
  }
  for (const value of [profile.contact?.linkedin, profile.contact?.github, profile.resume?.url, profile.resume?.preview]) {
    try { if (new URL(value).protocol !== 'https:') throw new Error(); } catch { errors.push('Public external links must use HTTPS'); }
  }
  return errors;
}
