import { useState } from 'react';
import { Field, Icon, Options } from '../../components/common/UI';
import { useRepository } from '../../services/repository';
import { actor } from '../../data/mock';
import { Pagination } from '../../components/common/Pagination';
import { searchText } from '../../utils/notifications';
const groups = ['Todas','Creación','Modificación','Publicación','Despublicación'] as const;
const size = 10;
const zone = 'America/Bogota';
const hour = new Intl.DateTimeFormat('es-CO',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:zone});
const day = new Intl.DateTimeFormat('sv-SE',{timeZone:zone});
const longDay = new Intl.DateTimeFormat('es-CO',{dateStyle:'long',timeZone:zone});
export function AuditLog() {
  const {events} = useRepository();
  const [action,setAction] = useState<(typeof groups)[number]>('Todas');
  const [query,setQuery] = useState('');
  const [user,setUser] = useState('');
  const [page,setPage] = useState(1);
  const [from,setFrom] = useState('');
  const [to,setTo] = useState('');
  const invalid = !!(from && to && from > to);
  const base = invalid ? [] : events.filter(item => {
    const date = day.format(new Date(item.time));
    return (!user || item.user === user) && (!from || date >= from) && (!to || date <= to) &&
      searchText([item.user,item.title,item.detail,...item.recipients].join(' ')).includes(searchText(query));
  });
  const filtered = base.filter(item => action === 'Todas' || item.action === action).sort((a,b) => b.time.localeCompare(a.time));
  const byDate = new Map<string,typeof filtered>();
  const current = Math.min(page,Math.max(1,Math.ceil(filtered.length/size)));
  filtered.slice((current-1)*size,current*size).forEach(item => {
    const key = day.format(new Date(item.time));
    const group = byDate.get(key) || [];
    group.push(item);
    byDate.set(key,group);
  });
  const users = [...new Set([actor,...events.map(item => item.user)])].sort((a,b) => a.localeCompare(b,'es'));
  function clear() {setAction('Todas');setQuery('');setUser('');setPage(1);setFrom('');setTo('');}
  return <section className="admin-width workspace audit">
    <h1>Registro de auditoría</h1>
    <p>Consulta quién creó, modificó, publicó o despublicó cada notificación.</p>
    <div className="audit-filters" onChange={()=>setPage(1)}>
      <Field label="Fecha desde"><input type="date" className="form-control" value={from} onChange={event=>setFrom(event.target.value)}/></Field>
      <Field label="Fecha hasta"><input type="date" className="form-control" value={to} onChange={event=>setTo(event.target.value)}/></Field>
      <Field label="Usuario"><select className="form-select" value={user} onChange={event=>setUser(event.target.value)}>
        <Options placeholder="Todos los usuarios" values={users}/>
      </select></Field>
      <Field label="Acción ejecutada"><select className="form-select" value={action} onChange={event=>setAction(event.target.value as typeof action)}>
        {groups.map(group=><option key={group}>{group}</option>)}
      </select></Field>
      <button className="audit-clear" onClick={clear}>Limpiar filtros</button>
      <Field label="Publicación / título o detalle"><input className="form-control" placeholder="Buscar por título, número o detalle de trazabilidad" value={query} onChange={event=>setQuery(event.target.value)}/></Field>
      <div role="status">{filtered.length} de {events.length} evento(s)</div>
    </div>
    {invalid && <p className="text-danger" role="alert">La fecha inicial debe ser anterior o igual a la final.</p>}
    {!filtered.length ? <div className="audit-empty">
      <Icon name="clock-history"/>
      <h2>No encontramos cambios con los filtros aplicados.</h2>
      <p>Prueba ajustando el rango de fechas o el tipo de evento.</p>
      <button className="btn btn-primary" onClick={clear}>Quitar filtros</button>
    </div> : <>
      <div className="table-frame" role="region" aria-label="Eventos de auditoría" tabIndex={0}>
        <table className="table">
          <thead><tr>{['Hora','Usuario','Acción','Publicación / Título','Detalle de trazabilidad'].map(label=><th key={label} scope="col">{label}</th>)}</tr></thead>
          {[...byDate].map(([key,items])=><tbody key={key}>
            <tr><th scope="rowgroup" colSpan={5}>{longDay.format(new Date(items[0].time))}</th></tr>
            {items.map(item=><tr key={item.id}>
              <td><time dateTime={item.time}>{hour.format(new Date(item.time))}</time></td>
              <td>{item.user}</td><td><span className={'status audit-'+item.action}>{item.action}</span></td>
              <td>{item.title}</td><td>{item.detail}</td>
            </tr>)}
          </tbody>)}
        </table>
      </div>
      <Pagination showSingle page={current} total={filtered.length} size={size} onPage={setPage}/>
    </>}
  </section>;
}

