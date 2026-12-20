import { nowBogota } from '../utils/calendar';
import { useSyncExternalStore } from 'react';
import { actor, seed } from '../data/mock';
import type { Action, Notice } from '../types';
import { classify, configurationError, generalReady, today, visible } from '../utils/notifications';
const key = 'notificaciones-demo-v1';
const listeners = new Set<() => void>();
function read() {
  const value = localStorage.getItem(key);
  if (value) {
    try { return JSON.parse(value) as ReturnType<typeof seed>; }
    catch { return seed(); }
  }
  return seed();
}
let snapshot = read();
window.addEventListener('storage', event => {
  if (event.key === key || event.key === null) {
    snapshot = read();
    listeners.forEach(listener => listener());
  }
});
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
};
export const useRepository = () => useSyncExternalStore(subscribe, () => snapshot);
function write(next: typeof snapshot) {
  localStorage.setItem(key, JSON.stringify(next));
  snapshot = next;
  listeners.forEach(listener => listener());
}
export const reset = () => write(seed());
export function requirements(notice: Notice) {
  return [generalReady(notice), notice.recipients.length > 0 && !notice.recipients.some(value => classify(value,notice.type==='Remates') === 'Por revisar'), notice.files.length > 0, !!notice.start && !configurationError(notice) && (!notice.end || notice.end>today())];
}
export function saveNotice(notice: Notice, action: Action, expected?: Notice) {
  const current = localStorage.getItem(key) ? read() : snapshot;
  const before = current.notices.find(item => item.id === notice.id);
  if (expected && JSON.stringify(before) !== JSON.stringify(expected)) {
    throw new Error('El registro cambió en otra vista. Vuelva a abrirlo para continuar.');
  }
  const next = {...notice, title:notice.title.trim()};
  if (action === 'Publicación') {
    if (!requirements(next).every(Boolean)) throw new Error('Complete los requisitos antes de publicar.');
    if (next.end && next.end <= today()) throw new Error('Indique una fecha de despublicación futura antes de publicar.');
    next.status = 'Publicada';

  }
  if (action === 'Despublicación') next.status = 'Despublicada';
  const labels = {title:'Título',group:'Clase',type:'Tipo',year:'Vigencia',month:'Mes',description:'Descripción',rule:'Normatividad',url:'Enlace',start:'Publicación',end:'Despublicación'} as const;
  const edited = {...next, start:notice.start};
  const changes = before ? (Object.keys(labels) as (keyof typeof labels)[]).filter(field => before[field] !== edited[field]).map(field => labels[field] + ': ' + (before[field] || '—') + ' → ' + (edited[field] || '—')) : [];
  if (before && JSON.stringify(before.recipients) !== JSON.stringify(next.recipients)) changes.push('Identificaciones: ' + before.recipients.length + ' → ' + next.recipients.length);
  if (before && JSON.stringify(before.files) !== JSON.stringify(next.files)) changes.push('Documentos: ' + before.files.length + ' → ' + next.files.length);
  const events = [] as typeof current.events;
  if (!before && action === 'Publicación') events.push(event(next,'Creación','Tipo: ' + next.type + ' · Vigencia: ' + next.year));
  if (before && action === 'Publicación' && changes.length) events.push(event(next,'Modificación',changes.join(' · ')));
  events.push(event(next,action, action === 'Creación' ? 'Tipo: ' + (next.type || 'Pendiente') + ' · Vigencia: ' + (next.year || 'Pendiente') :
    action === 'Modificación' ? changes.join(' · ') || 'Se guardaron los datos del registro.' :
    'Estado: ' + (before?.status ?? 'Borrador') + ' → ' + (action === 'Publicación' && next.start > nowBogota() ? 'Programada (' + next.start + ')' : next.status)));
  write({notices:before ? current.notices.map(item => item.id === next.id ? next : item) : [next,...current.notices], events:[...events.reverse(),...current.events]});
  return next;
}
function event(notice: Notice, action: Action, detail: string) {
  return {id:crypto.randomUUID(), action, user:actor, title:notice.title || 'Sin título', recipients:notice.recipients, detail, time:new Date().toISOString()};
}
export function searchNotices(filters: {group:Notice['group'];type:string;identifier:string;from:string;to:string;endFrom:string;endTo:string}) {
  return snapshot.notices.filter(notice => visible(notice) && notice.group === filters.group && notice.type === filters.type &&
    notice.recipients.includes(filters.identifier) && (!filters.from || notice.start >= filters.from) && (!filters.to || notice.start.slice(0,10) <= filters.to) &&
    (!filters.endFrom || notice.end >= filters.endFrom) && (!filters.endTo || (notice.end && notice.end <= filters.endTo)));
}
export const delay = () => new Promise<void>(resolve => setTimeout(resolve, 320));




