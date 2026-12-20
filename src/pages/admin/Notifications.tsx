import { nowBogota, edictEnd } from '../../utils/calendar';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Empty, Feedback, Field, Icon, Options, PublishModal, Status } from '../../components/common/UI';
import { Pagination } from '../../components/common/Pagination';
import { download } from '../../services/documents';
import { delay, requirements, saveNotice, useRepository } from '../../services/repository';
import { types, type Notice } from '../../types';
import { date, searchText, today } from '../../utils/notifications';
const list = '/admin/notificaciones';
const pageSize = 8;
function publicationCandidate(item:Notice) {
  if (item.type==='Edicto' && (item.status==='Despublicada' || (item.end && item.end<=today()))) {
    const start=nowBogota();
    return {...item,start,end:edictEnd(start)};
  }
  return item;
}
export function Notifications() {
  const {notices} = useRepository();
  const [query,setQuery] = useState('');
  const [group,setGroup] = useState('');
  const [status,setStatus] = useState('');
  const [year,setYear] = useState('');
  const [page,setPage] = useState(1);
  const [loading,setLoading] = useState(true);
  const [loadError,setLoadError] = useState(false);
  const [target,setTarget] = useState<Notice>();
  const [feedback,setFeedback] = useState(() => ({text:sessionStorage.getItem('admin-feedback') || '',error:false}));
  useEffect(() => {
    sessionStorage.removeItem('admin-feedback');
    const timer = setTimeout(() => setLoading(false), 320);
    return () => clearTimeout(timer);
  },[]);
  useEffect(() => {
    if (!feedback.text || feedback.error) return;
    const timer = setTimeout(() => setFeedback({text:"",error:false}),5000);
    return () => clearTimeout(timer);
  },[feedback]);
  async function load(fail = false) {
    setLoading(true); setLoadError(false);
    await delay();
    setLoading(false); setLoadError(fail);
  }
  const filtered = notices.filter(item => searchText(item.title + ' ' + item.recipients.join(' ')).includes(searchText(query)) &&
    (!group || item.group === group) && (!year || item.year === year) &&
    (!status || (status === 'Programada' ? item.status === 'Publicada' && item.start > nowBogota() :
      status === 'Finalizada' ? item.status === 'Publicada' && !!item.end && item.end <= today() :
      item.status === status && (status !== 'Publicada' || (item.start <= nowBogota() && (!item.end || item.end > today()))))));
  const currentPage = Math.min(page, Math.max(1, Math.ceil(filtered.length/pageSize)));
  const filter = (update:(value:string)=>void) => (value:string) => {update(value);setPage(1);};
  const removing = target?.status === 'Publicada' && (!target.end || target.end > today());
  function confirm() {
    if (!target) return;
    const current = notices.find(item => item.id === target.id);
    setTarget(undefined);
    if (!current || current !== target) {
      setFeedback({text:'El registro cambió. Vuelva a seleccionar la acción.',error:true}); return;
    }
    try {
      const next = saveNotice(removing ? target : publicationCandidate(target), removing ? 'Despublicación' : 'Publicación', target);
      setFeedback({text:removing ? 'La notificación se despublicó correctamente y ya no está disponible para consulta.' :
        next.start > nowBogota() ? 'La publicación quedó programada para el ' + date(next.start) + '.' :
        '«' + next.title + '» se publicó correctamente y ya está disponible para consulta ciudadana.',error:false});
    } catch (error) { setFeedback({text:(error as Error).message,error:true}); }
  }
  return <section className="admin-width workspace notice-list">
    <div className="section-heading"><div><h1>Administración de notificaciones</h1><p>Cree, edite, publique y despublique. Cada acción queda en auditoría.</p></div><Link to={list + '/nueva'} className="btn btn-primary"><Icon name="plus-lg"/> Nueva notificación</Link></div>
    <div className="fields four filter-bar">
      <Field label="Título o identificación"><input className="form-control" placeholder="Título o número de identificación" value={query} onChange={event => filter(setQuery)(event.target.value)}/></Field>
      <Field label="Clase"><select className="form-select" value={group} onChange={event => filter(setGroup)(event.target.value)}><Options values={Object.keys(types)} placeholder="Todos"/></select></Field>
      <Field label="Estado"><select className="form-select" value={status} onChange={event => filter(setStatus)(event.target.value)}><Options values={['Borrador','Publicada','Programada','Finalizada','Despublicada']} placeholder="Todos"/></select></Field>
      <Field label="Vigencia"><select className="form-select" value={year} onChange={event => filter(setYear)(event.target.value)}><Options values={[...new Set(notices.map(item => item.year).filter(Boolean))].sort().reverse()} placeholder="Todos"/></select></Field>
    </div>
    {feedback.error ? <Feedback message={feedback.text} error/> : feedback.text && <div className={feedback.text==="La notificación se creó correctamente."?"notice-success created":"notice-success"} role="status"><Icon name="check-circle-fill"/>{feedback.text}</div>}
    {loading ? <Empty><span className="spinner-border spinner-border-sm" aria-hidden="true"/> <span role="status">Cargando notificaciones…</span></Empty> :
      loadError ? <><Feedback message="Ocurrió un error simulado al cargar las notificaciones." error/><button className="btn btn-primary" onClick={() => load()}>Reintentar</button></> :
      filtered.length ? <><div className="table-frame" tabIndex={0} role="region" aria-label="Tabla de notificaciones"><table className="table admin-table"><thead><tr>{['Publicación','Área / Tipo','Vigencia','Fecha de publicación','Estado','Acciones'].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead><tbody>
        {filtered.slice((currentPage-1)*pageSize,currentPage*pageSize).map(item => {
          const unpublish = item.status === 'Publicada' && (!item.end || item.end > today());
          const publishCandidate = publicationCandidate(item);
          return <tr key={item.id}>
            <td><details>
              <summary title={item.title || 'Sin título'}><strong>{item.title || 'Sin título'}</strong>
                <small>{item.recipients.slice(0,2).join(', ')}{item.recipients.length > 2 && ' +' + (item.recipients.length - 2)}</small>
              </summary>
              <small>Despublicación: {date(item.end)}</small>
              {!!item.files.length && <button className="btn btn-sm btn-link px-0" onClick={() => download(item.files).catch(error => setFeedback({text:error.message,error:true}))}><Icon name="download"/> Descargar documentos ({item.files.length})</button>}
            </details></td>
            <td>{item.group === 'De cobro' ? 'Cobro' : item.group}<small>{item.type || '—'}</small></td>
            <td>{item.year || '—'}</td><td>{item.start ? date(item.start).replace(/\b0/g,'') : '—'}</td><td><Status notice={item}/></td>
            <td><div className="row-actions"><Link className="btn btn-sm btn-outline-secondary" to={list + '/' + item.id + '/editar'}><Icon name="pencil-fill"/> Editar</Link>
              {unpublish || requirements(publishCandidate).every(Boolean) ?
                <button className={'btn btn-sm ' + (unpublish ? 'btn-outline-danger' : 'btn-outline-success')} onClick={() => setTarget(item)}>{unpublish ? 'Despublicar' : 'Publicar'}</button> :
                <span className="small text-secondary">Publicación pendiente</span>}</div></td>
          </tr>;
        })}</tbody></table></div><Pagination page={currentPage} onPage={setPage} size={pageSize} total={filtered.length}/></> : <Empty>No hay notificaciones para los filtros seleccionados.</Empty>}
    {!loading && !loadError && <button className="btn btn-link px-0 mt-3" onClick={() => load(true)}>Simular error de carga</button>}
    {target && <PublishModal notice={removing ? target : publicationCandidate(target)} remove={!!removing} close={() => setTarget(undefined)} confirm={confirm}/>}
  </section>;
}



