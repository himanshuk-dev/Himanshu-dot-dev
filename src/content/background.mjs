// Only explicit public background records are converted into assistant evidence.
const describeQualification = item => `${item.name}, ${item.institution} (${item.period})`;
const describeRole = item => `${item.role} at ${item.company} (${item.date}). ${item.description} ${(item.contributions || []).join(' ')}`.trim();

export function buildBackgroundRecords(background, name) {
  const { earlierExperience = [], certifications = [], education = [], training = [] } = background;
  const records = earlierExperience.map(item => ({
    id: item.id,
    title: `${item.company} — earlier IT experience`,
    url: '/v1#v1-earlier-experience',
    aliases: [item.company, item.id.replace(/-/g, ' ')],
    text: describeRole(item),
    answer: {
      intro: `${name} worked as ${item.role} at ${item.company} (${item.date}).`,
      contribution: [item.description, ...(item.contributions || [])].join(' '),
    },
  }));
  if (earlierExperience.length) records.push({
    id: 'earlier-experience', title: 'Earlier IT experience', url: '/v1#v1-earlier-experience',
    aliases: ['earlier it experience', 'previous it experience', 'before software engineering', 'prior it experience', 'it operations background'],
    text: earlierExperience.map(describeRole).join(' '),
    answer: {
      intro: 'Before software engineering, his work spanned technical support, system administration and IT operations.',
      contribution: earlierExperience.map(item => `${item.company}: ${item.role} (${item.date}). ${(item.contributions || []).join(' ')}`).join(' '),
    },
  });
  if (certifications.length) records.push({
    id: 'certifications', title: 'Professional certifications', url: '/v1#v1-certifications',
    aliases: ['certifications', 'certificates', 'professional credentials'],
    text: `Published certifications: ${certifications.map(item => item.name).join('; ')}.`,
    answer: { intro: `His published certifications are ${certifications.map(item => item.name).join(' and ')}.` },
  });
  for (const item of certifications) records.push({
    id: item.id, title: item.name, url: '/v1#v1-certifications',
    aliases: [item.name, ...(item.aliases || [])],
    text: `${name}. ${item.name}.`,
    answer: { intro: `${name} lists ${item.name} among his professional certifications.` },
  });
  if (education.length) records.push({
    id: 'education', title: 'Education', url: '/v1#v1-education',
    aliases: ['education', 'degree', 'degrees', 'study', 'studied', 'university', 'mba', 'b.tech'],
    text: education.map(describeQualification).join('. '),
    answer: { intro: `His education includes ${education.map(describeQualification).join('; ')}.` },
  });
  if (training.length) records.push({
    id: 'professional-training', title: 'Professional training', url: '/v1#v1-training',
    aliases: ['professional training', 'udacity', 'nanodegree', 'aws agent engineer', 'springboard training', 'linkedin learning'],
    text: training.map(describeQualification).join('. '),
    answer: { intro: `His professional training includes ${training.map(describeQualification).join('; ')}.` },
  });
  return records;
}
