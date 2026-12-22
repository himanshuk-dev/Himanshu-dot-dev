// Only reviewed public measurements are eligible for display or model evidence.
export function publishedMetrics(role) {
 return (role?.metrics || []).filter(metric=>
  ['confirmed','estimate'].includes(metric.status) &&
  ['value','label','period','basis'].every(key=>typeof metric[key]==='string'&&metric[key].trim())
 );
}
export function metricSentence(metric) {
 return `${metric.status==='estimate'?'Estimated: ':''}${metric.value} ${metric.label} (${metric.period}). ${metric.basis}`;
}

const normalized = text => ` ${text.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()} `;
export function selectMetrics(role,question) {
 const metrics=publishedMetrics(role);
 const query=normalized(question);
 const matched=metrics.filter(metric=>metric.topics?.some(topic=>query.includes(normalized(topic))));
 return (matched.length?matched:metrics.filter(metric=>metric.prominence!=='detail')).slice(0,4);
}
