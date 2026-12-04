export const name = 'Grupo de Investigación Consolidado en Gravitación, Cosmología, Campos y Cuerdas';
export const university = 'Universidad Nacional de Trujillo';
export const faculty = 'Facultad de Ciencias Físicas y Matemáticas';
export const email = 'gracocc@unitru.edu.pe';
export const address = 'Av. Juan Pablo II s/n, Urb. San Andrés, 13011 Trujillo, La Libertad, Perú';
export const source = 'https://sites.google.com/unitru.edu.pe/gracocc';
export const url = (path = '') => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');
export const dateLabel = (value,lang='es') => new Intl.DateTimeFormat(lang==='en'?'en-US':'es-PE', {dateStyle:'long', timeZone:'UTC'}).format(new Date(value));
const monthLabel = (value,lang) => new Intl.DateTimeFormat(lang==='en'?'en-US':'es-PE', {month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(value+'-01'));
const endLabel = (event,lang) => event.endMonth ? monthLabel(event.endMonth,lang) : event.end !== event.start && event.end && dateLabel(event.end,lang);
export const period = (event,lang='es') => event.start
  ? [dateLabel(event.start,lang),endLabel(event,lang)].filter(Boolean).join(' – ')
  : lang==='en' ? 'Date to be confirmed' : 'Fecha por confirmar';
export const limaDay = () => new Date().toLocaleDateString('sv-SE', {timeZone:'America/Lima'});
export const status = (event, today = limaDay()) =>
  !event.start ? 'Fecha por confirmar' : today < event.start ? 'Próximo' : (event.endMonth ? today.slice(0,7) > event.endMonth : today > (event.end || event.start)) ? 'Finalizado' : 'En curso';