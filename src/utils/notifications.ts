import { nowBogota } from './calendar';
import { types, type Notice } from '../types';
export const today = () => new Intl.DateTimeFormat('sv-SE', {timeZone:'America/Bogota'}).format(new Date());
export const date = (value: string) => value ? value.slice(0,10).split('-').reverse().join('/') : '—';
export const normalize = (value: string) => value.normalize('NFKC').trim().toUpperCase();
export const searchText = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
export function classify(value: string, documentsOnly=false) {
  if (/^\d{5,15}$/.test(value)) return 'Documentos de identidad';
  if (documentsOnly) return 'Por revisar';
  if (/^AAA\d{4}[A-Z]{3,4}$/.test(value)) return 'CHIP';
  if (/^[A-Z]{3}\d{2}[A-Z0-9]$/.test(value)) return 'Placas';
  return 'Por revisar';
}
export function parseRecipients(input: string, existing: string[]) {
  const seen = new Set(existing);
  const added: string[] = [];
  let duplicates = 0;
  for (const raw of input.split(/[\n\r\t,;]+/)) {
    const value = normalize(raw);
    if (!value) continue;
    if (seen.has(value)) { duplicates++; continue; }
    seen.add(value);
    added.push(value);
  }
  return { added, duplicates };
}
export const visible = (notice: Notice, day = nowBogota()) =>
  notice.status === 'Publicada' && !!notice.start && notice.start <= day && (!notice.end || notice.end > day);
export function configurationError(notice: Notice) {
  if (notice.end && notice.end <= (notice.start || today())) return 'La fecha de despublicación debe ser posterior a la publicación.';
  if (notice.url) {
    try { if (!['https:', 'http:'].includes(new URL(notice.url).protocol)) return 'Ingrese un enlace HTTP o HTTPS válido.'; }
    catch { return 'Ingrese un enlace HTTP o HTTPS válido.'; }
  }
  return '';
}
export const generalReady = (notice: Notice) => !!(notice.title.trim() && notice.year && notice.month && types[notice.group].some(value => value === notice.type));



