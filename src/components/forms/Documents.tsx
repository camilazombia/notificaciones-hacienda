import { useRef, useState } from 'react';
import { Feedback, Icon } from '../common/UI';
import { download, upload } from '../../services/documents';
import type { Attachment } from '../../types';
export function Documents({files,add,remove,busy,onBusy}:{files:Attachment[];add:(files:Attachment[])=>void;remove:(id:string)=>void;busy:boolean;onBusy:(busy:boolean)=>void}) {
  const input = useRef<HTMLInputElement>(null);
  const [drag,setDrag] = useState(false);
  const [error,setError] = useState('');
  async function handle(selection: FileList | null) {
    if (!selection?.length || busy) return;
    onBusy(true);
    const results = await Promise.allSettled(Array.from(selection,upload));
    add(results.flatMap(result => result.status === 'fulfilled' ? [result.value] : []));
    setError(results.flatMap(result => result.status === 'rejected' ? [result.reason?.message || 'No se pudo guardar un PDF.'] : []).join(' '));
    onBusy(false);
  }
  return <>
    <h3 className="files-label"><b className="required">*</b> Archivos de la publicación</h3>
    <button className={'drop-zone ' + (drag ? 'drag' : '')} type="button" disabled={busy}
      onClick={()=>input.current?.click()}
      onDragOver={event=>{event.preventDefault();setDrag(true);}}
      onDragLeave={()=>setDrag(false)}
      onDrop={event=>{event.preventDefault();setDrag(false);void handle(event.dataTransfer.files);}}>
      <Icon name="upload"/>
      <strong>Arrastra y suelta o <u>selecciona un archivo</u></strong>
      <span aria-live="polite">{busy ? 'Guardando archivos…' : 'Tamaño máximo 20 MB. Formato PDF.'}</span>
    </button>
    <input ref={input} type="file" accept=".pdf,application/pdf" multiple hidden onChange={event=>{void handle(event.currentTarget.files);event.currentTarget.value='';}}/>
    <Feedback message={error} error/>
    {!!files.length && <ul className="attached-files">{files.map(file=>
      <li className="file-row" key={file.id}>
        <Icon name="file-earmark-text"/>
        <button type="button" className="file-name" aria-label={'Descargar '+file.name} title="Descargar PDF"
          onClick={()=>download([file]).catch(error=>setError(error.message))}>
          {file.name}<small>{Math.max(1,Math.round(file.size/1024)).toLocaleString('es-CO')} KB</small>
        </button>
        <button type="button" className="icon-button" aria-label={'Eliminar '+file.name} onClick={()=>remove(file.id)}><Icon name="trash"/></button>
      </li>
    )}</ul>}
  </>;
}
