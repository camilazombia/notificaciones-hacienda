import { Field, Options } from '../common/UI';
import { types, type Notice } from '../../types';
import { configurationError, date, today } from '../../utils/notifications';
export type Update = <K extends keyof Notice>(key:K,value:Notice[K]) => void;
const years = Array.from({length:30},(_,index) => String(new Date().getFullYear()+1-index));
const months = Array.from({length:12},(_,index) => new Intl.DateTimeFormat('es-CO',{month:'long',timeZone:'UTC'}).format(new Date(Date.UTC(2026,index,1))));
const billing = 'Facturación';
const subtypes = types.Tributarias.filter(type=>type.startsWith(billing)).reverse();
export function typeLabel(type:string) {
  if (!type) return 'Seleccione tipo';
  if (type === 'Remates') return 'Notificación Remates Tributarios';
  if (type.startsWith(billing)) return 'Notificación facturación' + (type===billing?'':' ('+type.split(' - ')[1]+')');
  return 'Notificación por '+type.toLowerCase();
}
export function GeneralFields({notice,update}:{notice:Notice;update:Update}) {
  const isBilling = notice.group==='Tributarias' && notice.type.startsWith(billing);
  const choices = notice.group==='Tributarias' ? ['Edicto','Aviso',billing] : types['De cobro'];
  return <div className="fields two">
    <fieldset><legend><b className="required">*</b> Clase de notificación</legend><div className="radio-list">{(Object.keys(types) as Notice['group'][]).map(group => <label key={group}><input className="visually-hidden" type="radio" name="group" checked={notice.group === group} onChange={() => {update('group',group);if (!['Aviso','Edicto'].includes(notice.type)) update('type','');}}/>{group === 'Tributarias' ? 'Tributaria' : group}</label>)}</div></fieldset>
    <Field label="*Tipo de notificación">
      <select className="form-select" required value={isBilling ? billing : notice.type} onChange={event=>update('type',event.target.value)}>
        <option value="" hidden>Selecciona una opción</option>
        {choices.map(value=><option key={value} value={value}>{typeLabel(value)}</option>)}
      </select>
    </Field>
    {isBilling && <div className="full"><Field label="*Tipo de notificación de facturación">
      <select className="form-select" required value={notice.type===billing?'':notice.type} onChange={event=>update('type',event.target.value)}>
        <option value="" hidden>Selecciona una opción</option>
        {subtypes.map(value=><option key={value} value={value}>{value.replace(' - Edicto',' edicto').replace(' - Resolución de',' resolución')}</option>)}
      </select>
    </Field></div>}
    <div className="full"><Field label="*Título de la notificación"><input className="form-control" required placeholder="Ej. Edicto de notificación tributaria 2026" value={notice.title} onChange={event => update('title',event.target.value)}/></Field></div>
    <Field label="*Vigencia"><select className="form-select" required value={notice.year} onChange={event => update('year',event.target.value)}><Options values={[...new Set([...(notice.year ? [notice.year] : []),...years])].sort().reverse()}/></select></Field>
    <Field label="*Mes"><select required className="form-select" value={notice.month} onChange={event => update('month',event.target.value)}><Options values={months}/></select></Field>
    <div className="full"><Field label="Descripción (opcional)"><textarea rows={1} placeholder="Agregue información complementaria si es necesaria." className="form-control" value={notice.description} onChange={event => update('description',event.target.value)}/></Field></div>
  </div>;
}
export function Configuration({notice,update}:{notice:Notice;update:Update}) {
  const error = configurationError(notice);
  return <div className="fields two">
    <div className="full"><Field label="Normatividad aplicable (opcional)"><select className="form-select" value={notice.rule} onChange={event => update('rule',event.target.value)}><Options values={['Artículo 565 del Estatuto Tributario','Artículo 568 del Estatuto Tributario','Decreto Único Sectorial 639 de 2025']}/></select></Field></div>
    <div className="full"><Field label="Enlace adicional (opcional)"><input type="url" className="form-control" placeholder="https://ejemplo.gov.co" value={notice.url} onChange={event => update('url',event.target.value)}/></Field></div>
    <label className="field schedule-start">
      <span><b className="required">*</b> Fecha de publicación</span>
      <span className="date-control">
        <input type="datetime-local" required className="form-control" min="1900-01-01T00:00" max="9998-12-31T23:59"
          value={notice.start.length===10 ? notice.start+'T00:00' : notice.start}
          onChange={event=>update('start',event.target.value)}/>
        <span aria-hidden="true">{notice.start ? date(notice.start)+' '+(notice.start.slice(11,16)||'00:00') : 'DD/MM/AAAA'}</span>
      </span>
    </label>
    <label className="field">
      <span>Fecha de despublicación</span>
      <span className="date-control">
        <input className="form-control" readOnly disabled={!!notice.start && !notice.end}
          value={notice.end ? date(notice.end)+(notice.type==='Edicto'?' (10 días hábiles)':'') : notice.start?'No aplica':''}
          placeholder="DD/MM/AAAA"/>
        <i className="bi bi-calendar-date" aria-hidden="true"/>
      </span>
    </label>
    {error && <p className="text-danger full" role="alert">{error}</p>}
    {!error && notice.status !== 'Publicada' && notice.end && notice.end <= today() &&
      <p className="text-danger full" role="alert">Indique una fecha de despublicación futura antes de publicar.</p>}
  </div>;
}


