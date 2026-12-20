import { nowBogota, edictEnd } from '../../utils/calendar';
import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Feedback, Icon, PublishModal } from '../common/UI';
import { Configuration, GeneralFields, typeLabel, type Update } from '../forms/NoticeFields';
import { Documents } from '../forms/Documents';
import { Recipients } from '../forms/Recipients';
import { requirements, saveNotice } from '../../services/repository';
import { date, today } from '../../utils/notifications';
import type { Notice } from '../../types';
const list = '/admin/notificaciones';
const steps = ['Datos de la notificación','Notificados','Documentos','Configuración y fechas'];
const progressLabels = ['Datos generales','Notificados','Documentos PDF','Configuración'];
export function NoticeEditor({initial,editing=false}:{initial:Notice;editing?:boolean}) {
  const [notice,setNotice] = useState(initial);
  const [params] = useSearchParams();
  const [section,setSection] = useState<number | null>(params.get('seccion') === 'fechas' ? 3 : 0);
  const [confirm,setConfirm] = useState(false);
  const [error,setError] = useState('');
  const [uploading,setUploading] = useState(false);
  const navigate = useNavigate();
  const update:Update = (key,value) => setNotice(previous => {
    const next = {...previous,[key]:value};
    if (key==='start' || key==='type') next.end=next.type==='Edicto'?edictEnd(next.start):'';
    return next;
  });
  const ready = requirements(notice);
  const published = notice.status === 'Publicada';
  const canPublish = ready.every(Boolean) && (!notice.end || notice.end > today());
  const title = editing ? 'Editar notificación' : 'Nueva notificación';
  const summaries = [
    (notice.group==='Tributarias'?'Tributaria':notice.group)+' · '+typeLabel(notice.type),
    notice.recipients.length ? notice.recipients.length+' agregados' : 'Pegue números de documento, CHIP o placas desde Excel',
    notice.files.length ? (notice.files.length===1?'1 archivo PDF adjunto':notice.files.length+' archivos PDF adjuntos') : 'Adjunte uno o varios documentos',
    (notice.type.split(' - ')[0] || 'Aviso')+' · '+(!notice.start ? 'Sin fecha programada' :
      notice.end ? 'Despublicación automática: '+date(notice.end)+(notice.type==='Edicto'?' (10 días hábiles)':'') : 'Despublicación: No aplica')
  ];
  const completed = [...ready];
  completed[3] = ready[3] && (!notice.end || notice.end>today());
  const hints = ['Falta tipo, título, vigencia o mes',notice.recipients.length ? 'Hay identificaciones por revisar' : 'Faltan notificados','Faltan documentos PDF',
    !notice.start ? 'Falta fecha de publicación' : 'Revise la configuración y las fechas'];
  const details = [summaries[0]+' ('+notice.year+')',notice.recipients.length+' identificación(es) cargada(s)',summaries[2],'Fecha lista ('+date(notice.start)+' '+notice.start.slice(11,16)+')'];
  function save(publish = false) {
    setConfirm(false);
    if (uploading) return;
    try {
      if ((publish || published) && !ready.every(Boolean)) throw new Error('Complete todos los requisitos de publicación.');
      const value = {...notice, start:published ? (notice.start || today()) : notice.start};
      const next = saveNotice(value, publish ? 'Publicación' : editing ? 'Modificación' : 'Creación', editing ? initial : undefined);
      sessionStorage.setItem('admin-feedback', publish ? next.start > nowBogota() ? 'La publicación quedó programada para el ' + date(next.start) + '.' :
        'La notificación se publicó correctamente y ya está disponible para consulta.' :
        editing ? 'La notificación se actualizó correctamente.' : 'La notificación se creó correctamente.');
      navigate(list);
    } catch (error) {setError((error as Error).message);}
  }
  const content = [
    <GeneralFields notice={notice} update={update}/>,
    <Recipients documentsOnly={notice.type==='Remates'} values={notice.recipients} update={values => update('recipients',values)}/>,
    <Documents files={notice.files} busy={uploading} onBusy={setUploading}
      add={files => setNotice(previous => ({...previous,files:[...previous.files,...files]}))}
      remove={id => setNotice(previous => ({...previous,files:previous.files.filter(file => file.id !== id)}))}/>,
    <Configuration notice={notice} update={update}/>,
  ];
  return <section className="editor-width editor">
    <nav className="crumbs" aria-label="Ruta de navegación"><Link to="/">Inicio</Link><Link to={list}>Notificaciones</Link><span aria-current="page">{title}</span></nav>
    <h1>{title}</h1>
    <Feedback message={error} error/>
    <div className="editor-grid">
      <div className="editor-sections">{steps.map((step,index) => <section className="editor-step" key={step}>
        <h2><button type="button" aria-expanded={section === index} aria-controls={'step-' + index} onClick={() => setSection(section === index ? null : index)}><span className="step-icon">{index+1}</span><strong>{step}</strong><small>{summaries[index]}</small><Icon name={section === index ? 'chevron-up' : 'chevron-down'}/></button></h2>
        <div id={'step-' + index} className="step-body" hidden={section !== index}>{content[index]}</div>
      </section>)}</div>
      <aside className="progress-panel"><h2>Estado de la notificación</h2><p>Complete los requisitos para habilitar la notificación.</p>
        <progress className={ready[2] ? "with-files" : undefined} aria-label="Requisitos completos" value={completed.filter(Boolean).length} max={ready.length}/>
        <ul>{progressLabels.map((label,index) => <li key={label}><Icon name={completed[index] ? 'check-circle-fill' : 'circle-fill'}/><div><strong>{label}</strong><small>{completed[index] ? details[index] : hints[index]}</small></div></li>)}</ul>
      </aside>
    </div>
    <div className="editor-actions"><Link className="btn btn-outline-secondary" to={list}>Cancelar</Link><div>
      <button className={published ? 'btn btn-primary' : 'btn btn-outline-primary'} disabled={uploading || (published && !ready.every(Boolean))} onClick={() => save()}>{editing ? 'Guardar cambios' : 'Guardar como borrador'}</button>
      {!published && <button className="btn btn-primary" disabled={uploading || !canPublish} onClick={() => setConfirm(true)}>Publicar</button>}
    </div></div>
    {confirm && <PublishModal notice={notice} remove={false} close={() => setConfirm(false)} confirm={() => save(true)}/>}
  </section>;
}





