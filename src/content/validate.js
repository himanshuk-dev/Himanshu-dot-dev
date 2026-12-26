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

export function validateCatalog(projects, experience, featuredIds) {
  const errors = [];
  const roleIds = new Set();
  for (const role of experience) {
    if (!role.id || roleIds.has(role.id)) errors.push(`Duplicate employment ID: ${role.id}`);
    roleIds.add(role.id);
    for (const field of ['company', 'role', 'date', 'description']) {
      if (typeof role[field] !== 'string' || !role[field].trim()) errors.push(`${role.id}.${field} is required`);
    }
  }
  for (const [id, project] of Object.entries(projects)) {
    if (id !== project.id) errors.push(`Project ID mismatch: ${id}`);
    for (const field of ['projectName', 'description', 'cardTitle', 'techStack']) {
      if (typeof project[field] !== 'string' || !project[field].trim()) errors.push(`${id}.${field} is required`);
    }
    if (project.experienceId && !roleIds.has(project.experienceId)) errors.push(`Unknown employment: ${project.experienceId}`);
    if (project.experienceId && (project.role || project.timeline)) errors.push(`${id} duplicates employment facts`);
    if (!project.experienceId && (!project.role || !project.timeline)) errors.push(`${id} needs role and timeline`);
    if (!Array.isArray(project.tracks) || !project.tracks.length) errors.push(`${id} needs project tracks`);
    if (!Array.isArray(project.impact)) errors.push(`${id} needs an impact array`);
    if (project.caseStudy && (!project.caseStudy.problem || !project.caseStudy.validation || !project.caseStudy.decisions?.length)) errors.push(`${id} needs complete decision evidence`);
  }
  if (new Set(featuredIds).size !== featuredIds.length) errors.push('Duplicate featured project');
  for (const id of featuredIds) {
    if (!Object.prototype.hasOwnProperty.call(projects, id)) errors.push(`Unknown featured project: ${id}`);
    else if (!projects[id].outcome) errors.push(`${id} needs a featured outcome`);
  }
  return errors;
}

export function validateBackground(background) {
  const errors = [];
  const ids = new Set();
  const fields = {
    earlierExperience: ['company', 'role', 'date', 'description'],
    certifications: ['name'],
    education: ['name', 'institution', 'period'],
    training: ['name', 'institution', 'period'],
  };
  for (const [group, required] of Object.entries(fields)) {
    if (!Array.isArray(background[group])) {
      errors.push(`${group} must be an array`);
      continue;
    }
    for (const item of background[group]) {
      if (!item.id || ids.has(item.id)) errors.push(`Invalid or duplicate background ID: ${item.id}`);
      ids.add(item.id);
      for (const field of required) {
        if (typeof item[field] !== 'string' || !item[field].trim()) errors.push(`${item.id}.${field} is required`);
      }
      if (item.contributions && (!Array.isArray(item.contributions) || item.contributions.some(value => typeof value !== 'string' || !value.trim()))) {
        errors.push(`${item.id}.contributions must contain nonempty text`);
      }
    }
  }
  return errors;
}
