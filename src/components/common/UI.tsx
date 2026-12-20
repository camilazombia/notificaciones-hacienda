import { nowBogota } from '../../utils/calendar';
import { useEffect, useRef, type ReactNode } from 'react';
import { date, today } from '../../utils/notifications';
import type { Notice } from '../../types';
export function Icon({name}: {name:string}) { return <i className={'bi bi-' + name} aria-hidden="true"/>; }
export function Field({label,children}: {label:string;children:ReactNode}) {
  return <label className="field"><span>{label.startsWith('*') ? <><b className="required" aria-hidden="true">* </b>{label.slice(1)}</> : label}</span>{children}</label>;
}
export function Options({values,placeholder='Selecciona una opción'}:{values:readonly string[];placeholder?:string}) {
  return <><option value="">{placeholder}</option>{values.map(value => <option key={value}>{value}</option>)}</>;
}
export function Status({notice, publicView=false}:{notice:Notice;publicView?:boolean}) {
  const label = publicView ? 'Vigente' : notice.status === 'Publicada' ?
    notice.start > nowBogota() ? 'Programada' : notice.end && notice.end <= today() ? 'Finalizada' : 'Publicada' : notice.status;
  return <span className={'status status-' + label}>{label}</span>;
}
export function Modal({title,body,action,close,confirm,danger=false}:{title:string;body:ReactNode;action:string;close:()=>void;confirm:()=>void;danger?:boolean}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  },[]);
  return <dialog ref={ref} aria-labelledby="modal-title" onCancel={close} onClick={event => {if (event.target === ref.current) close();}}>
    <div className="dialog-content"><header><h2 id="modal-title">{title}</h2><button className="icon-button" aria-label="Cerrar" onClick={close}><Icon name="x-lg"/></button></header>
    <div className="dialog-body">{body}</div><footer><button className="btn btn-outline-primary" autoFocus onClick={close}>Cancelar</button><button className={'btn ' + (danger ? 'btn-danger' : 'btn-primary')} onClick={confirm}>{action}</button></footer></div>
  </dialog>;
}
export function PublishModal({notice,remove,close,confirm}:{notice:Notice;remove:boolean;close:()=>void;confirm:()=>void}) {
  const action = remove ? 'Despublicar' : 'Publicar';
  return <Modal title={'¿' + action + ' esta notificación?'} body={<><p>{remove ? <>«{notice.title}»</> : <strong>«{notice.title}»</strong>} {remove ? 'dejará de mostrarse en la consulta ciudadana.' : 'será visible para la ciudadanía desde ' + (notice.start && notice.start > nowBogota() ? date(notice.start) : 'hoy') + '.'}</p>{remove && <p>Podrá volver a publicarla.</p>}</>} action={action} close={close} confirm={confirm} danger={remove}/>;
}
export function Feedback({message,error=false}:{message:string;error?:boolean}) {
  return message ? <div className={'alert alert-' + (error ? 'danger' : 'success')} role={error ? 'alert' : 'status'}><Icon name={error ? 'exclamation-circle' : 'check-circle'}/> {message}</div> : null;
}
export function Empty({children}:{children:ReactNode}) { return <div className="empty">{children}</div>; }


