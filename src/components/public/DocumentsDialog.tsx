import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { download, read } from '../../services/documents';
import type { Attachment, Notice } from '../../types';
import { Icon } from '../common/UI';

function fileSize(bytes:number){
  const mb=bytes>=1048576;
  return (bytes/(mb?1048576:1024)).toLocaleString('es-CO',{maximumFractionDigits:1})+(mb?' MB':' KB');
}
export function DocumentsDialog({item,close}:{item:Notice;close:()=>void}){
  const ref=useRef<HTMLDialogElement>(null);
  const [message,setMessage]=useState('');
  const [failed,setFailed]=useState(false);
  const [finished,setFinished]=useState(false);
  useEffect(()=>{
    const dialog=ref.current!;
    dialog.showModal();
    return ()=>dialog.close();
  },[]);
  useEffect(()=>{
    if(!finished)return;
    const timer=setTimeout(close,4000);
    return ()=>clearTimeout(timer);
  },[finished,close]);
  async function save(files:Attachment[]){
    const kind=files.length===1?'documento PDF':'archivo ZIP';
    try{
      await download(files);
      setMessage('Se inició la descarga del '+kind+'.');
      setFailed(false);
    }catch{
      setMessage('No fue posible descargar el '+kind+'. Inténtalo nuevamente.');
      setFailed(true);
    }
    ref.current?.close();setFinished(true);
  }
  async function view(file:Attachment){
    try{
      const url=URL.createObjectURL(new Blob([await read(file)],{type:'application/pdf'}));
      const link=document.createElement('a');
      link.href=url;link.target='_blank';link.rel='noopener';link.click();
      setTimeout(()=>URL.revokeObjectURL(url),60000);
    }catch{setMessage('No fue posible abrir el PDF. Inténtalo nuevamente.')}
  }
  const multiple=item.files.length>1;
  return <>
    <dialog ref={ref} className="pdf-list" aria-labelledby="pdf-title" onCancel={close} onClick={e=>{if(e.target===ref.current)close()}}>
      <header><h2 id="pdf-title">{item.type} - Vigencia {item.year}</h2><button aria-label="Cerrar" onClick={close}><Icon name="x-lg"/></button></header>
      <div className="pdf-body">
        <p>Esta publicación tiene <strong>{item.files.length} {multiple?'documentos':'documento'}</strong>. {multiple?'Puede verlos o descargarlos uno por uno, o descargarlos todos.':'Puede verlo o descargarlo.'}</p>
        <ul>{item.files.map(file=><li key={file.id}>
          <Icon name="file-earmark-text"/><strong>{file.name}<span>{fileSize(file.size)}</span></strong>
          <button onClick={()=>view(file)}>Ver</button><button onClick={()=>save([file])}>Descargar</button>
        </li>)}</ul>
        {!finished && message && <div role="alert">{message}</div>}
      </div>
      {multiple && <footer><button onClick={()=>save(item.files)}>Descargar todos ({item.files.length})</button></footer>}
    </dialog>
    {finished && createPortal(<div className={'download-note '+(failed?'failed':'')} role="status"><Icon name={failed?'x-circle-fill':'check-circle-fill'}/>{message}</div>,document.body)}
  </>;
}
