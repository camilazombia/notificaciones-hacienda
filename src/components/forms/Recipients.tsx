import { useMemo, useRef, useState } from 'react';
import { Field, Icon, Modal, Options } from '../common/UI';
import { classify, normalize, parseRecipients } from '../../utils/notifications';

const groups = ['Documentos de identidad','CHIP','Placas','Por revisar'] as const;

async function readRecipients(file:File) {
  if (!/\.(xlsx?|csv)$/i.test(file.name)) throw new Error();
  const {read,utils} = await import('@e965/xlsx');
  const csv = /\.csv$/i.test(file.name);
  const book = read(csv ? await file.text() : await file.arrayBuffer(), {
    type:csv?'string':'array', raw:true, cellFormula:false, cellHTML:false, sheets:0
  });
  const sheet = book.Sheets[book.SheetNames[0]];
  const cells = Object.keys(sheet).filter(key=>/^[A-Z]+\d+$/.test(key))
    .map(key=>({address:utils.decode_cell(key),text:utils.format_cell(sheet[key]).trim()}))
    .filter(cell=>cell.text)
    .sort((a,b)=>a.address.r-b.address.r || a.address.c-b.address.c);
  return cells.map(cell=>cell.text).join('\n');
}

export function Recipients({values,update,documentsOnly}:{values:string[];update:(values:string[])=>void;documentsOnly:boolean}) {
  const [input,setInput] = useState('');
  const [summary,setSummary] = useState<{added:string[];duplicates:number}>();
  const [filter,setFilter] = useState('');
  const [kind,setKind] = useState('');
  const [confirm,setConfirm] = useState(false);
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');
  const picker = useRef<HTMLInputElement>(null);
  const matches = useMemo(() => {
    const grouped = new Map<string,string[]>();
    const query = normalize(filter);
    for (const value of values) {
      if (!value.includes(query)) continue;
      const group = classify(value,documentsOnly);
      if (kind && group !== kind) continue;
      const items = grouped.get(group) || [];
      items.push(value);
      grouped.set(group,items);
    }
    return grouped;
  },[values,filter,kind,documentsOnly]);
  const review = summary?.added.filter(value=>classify(value,documentsOnly)==='Por revisar') ?? [];
  function resetFilters(){setFilter('');setKind('');}
  function clear(){
    update([]);setInput('');setSummary(undefined);setError('');resetFilters();setConfirm(false);
  }
  function add() {
    const result = parseRecipients(input,values);
    update([...values,...result.added]);
    setSummary(result);setInput('');setError('');resetFilters();
  }
  async function load(file:File) {
    setBusy(true);setError('');setSummary(undefined);
    try {
      const text = await readRecipients(file);
      if (text) setInput(previous=>previous ? previous+'\n'+text : text);
      else setError('La primera hoja no contiene registros.');
    } catch {setError('No se pudo leer el archivo. Verifique el formato o pegue los datos desde Excel.');}
    finally {setBusy(false);}
  }
  return <div className="recipients">
    <label htmlFor="identifications"><b className="required">*</b> {documentsOnly?'Número de documento':'Número de documento, CHIP o placa'}</label>
    <p id="import-help">Pegue una o varias columnas de Excel o <button type="button" className="import-link" disabled={busy} onClick={()=>picker.current?.click()}>{busy?'leyendo archivo…':'cargue el archivo'}</button> (.xlsx, .xls o .csv). Cada valor se agrega a una sola lista, se valida su formato y los duplicados se omiten.</p>
    <input hidden ref={picker} type="file" accept=".xlsx,.xls,.csv" onChange={e=>{
      const file=e.target.files?.[0];e.target.value='';if(file)void load(file);
    }}/>
    <textarea id="identifications" aria-describedby="import-help" className="form-control paste-box" placeholder={documentsOnly?'Ejemplo:\n52345678':'Ejemplo:\n52345678\nAAA0123XYZ\nABC123'} value={input} onChange={e=>{setInput(e.target.value);setError('');setSummary(undefined);}}/>
    {error && <div role="alert" className="text-danger">{error}</div>}
    {summary && <div role="status" className={'validation-result'+(review.length?' warning':'')}>
      <strong>Resultado de validación:</strong> {summary.added.length} registro(s) procesado(s) · {summary.duplicates} duplicado(s) omitido(s) · {review.length} marcado(s) en “Por revisar”.
      {!!review.length && <ul>{review.slice(0,4).map(value=><li key={value}>“{value}” {documentsOnly?'no es un número de documento válido para Remates Tributarios.':'no corresponde a un documento, CHIP o placa válido.'}</li>)}</ul>}
    </div>}
    <div className="recipient-actions">
      <span>{documentsOnly?'Para remates solo se admiten números de documento.':'Puede pegar varios valores a la vez (validación automática de documento, CHIP, placa y duplicados).'}</span>
      <button className="btn btn-outline-primary" disabled={busy || (!input && !values.length)} onClick={()=>values.length?setConfirm(true):clear()}>Limpiar lista</button>
      <button className="btn btn-primary" disabled={busy || !input.trim()} onClick={add}>Agregar registros</button>
    </div>
    <h3>Consultar y gestionar notificados</h3>
    <div className="fields two">
      <Field label="Buscar en la lista"><input className="form-control" placeholder={documentsOnly?'Número de documento':'Número de documento, CHIP o placa'} value={filter} onChange={event=>setFilter(event.target.value)}/></Field>
      <Field label="Mostrar tipo"><select className="form-select" value={kind} onChange={event=>setKind(event.target.value)}><Options values={groups}/></select></Field>
    </div>
    {!matches.size && <div className="recipient-empty" role="status">{filter || kind?'No se encontraron identificaciones que coincidan con la búsqueda.':'No hay registros para mostrar.'}</div>}
    {groups.map(name=>{
      const items=matches.get(name);
      if (!items) return null;
      return <section key={name} className={'recipient-group'+(name==='Por revisar'?' review':'')}>
        <h4>{name==='CHIP'?'Chips':name} <span>{items.length}</span><small>{name==='Por revisar'?'Verifique estos valores antes de publicar.':'Identificaciones registradas'}</small></h4>
        <div className="recipient-items" tabIndex={0} role="region" aria-label={name}>{items.map(value=><button className="recipient" type="button" key={value} onClick={()=>{update(values.filter(item=>item!==value));setSummary(undefined);}} aria-label={'Eliminar '+value}>{value} <Icon name="x-lg"/></button>)}</div>
      </section>;
    })}
    {confirm && <Modal title="¿Limpiar la lista de notificados?" body="Se eliminarán todas las identificaciones de esta lista, incluidas las que no se muestran por los filtros." action="Limpiar" close={()=>setConfirm(false)} confirm={clear} danger/>}
  </div>;
}
