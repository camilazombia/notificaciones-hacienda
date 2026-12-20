import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Field, Icon, Feedback, Empty } from '../common/UI';
import { Pagination } from '../common/Pagination';
import { delay, searchNotices, useRepository } from '../../services/repository';
import { classify, date, normalize } from '../../utils/notifications';
import { types, type Group } from '../../types';
import { notices } from './PublicHeading';
import { DocumentsDialog } from './DocumentsDialog';
import '../../styles/finder.css';

const cards = [
  ['tributarias','aviso','file-earmark-text','Aviso o edicto','Actos de impuestos notificados por aviso o por edicto.','notificaciones por aviso o edicto impuestos'],
  ['tributarias','facturacion','receipt','Facturación','Edictos emplazatorios y resoluciones de facturación.','notificación facturación impuestos'],
  ['cobro','aviso','bank','Aviso o edicto','Actos de cobro notificados por aviso o edicto.','notificaciones por aviso o edicto cobro'],
  ['cobro','remates','hammer','Remates','Avisos de remate. Búsqueda solo por número de documento.','notificación remates impuestos']
];
const size=8;
type Filters=Parameters<typeof searchNotices>[0];
const blank={from:'',to:'',endFrom:'',endTo:''};

export function SearchForm({initialGroup,mode}:{initialGroup:Group;mode:string}) {
  const index=mode==='remates'?3:mode==='facturacion'?1:initialGroup==='Tributarias'?0:2;
  return <>
    <h1>Consulta de notificaciones en página web</h1>
    <p>Elija el tipo de consulta y busque con su número de documento, CHIP o placa para ver y descargar el acto administrativo publicado.</p>
    <nav className="modes" aria-label="Tipo de consulta">
      {cards.map(([path,topic,icon,name,description],i)=>
        <Link key={i} aria-current={index===i?'page':undefined} preventScrollReset to={notices+'/'+path+'?tema='+topic+'&consultar=1'}>
          <span><Icon name={icon}/><b>{i<2?'Tributarias':'Cobro'}</b></span>
          <strong>{name}</strong>{description}
          {index===i && <Icon name="check-circle-fill"/>}
        </Link>)}
    </nav>
    <FiltersPanel key={index} group={initialGroup} index={index}/>
  </>;
}

function FiltersPanel({group,index}:{group:Group;index:number}) {
  useRepository();
  const auction=index===3, billing=index===1;
  const choices=auction?['Remates']:billing?[types.Tributarias[3],types.Tributarias[2]]:['Aviso','Edicto'];
  const [type,setType]=useState(auction?'Remates':'');
  const [identifier,setIdentifier]=useState('');
  const [range,setRange]=useState(blank);
  const [query,setQuery]=useState<Filters>();
  const [page,setPage]=useState(1);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [selected,setSelected]=useState({id:'',key:0});
  const results=query?searchNotices(query):[];
  const item=results.find(row=>row.id===selected.id);
  const current=Math.min(page,Math.max(1,Math.ceil(results.length/size)));
  function clear(){
    setType(auction?'Remates':'');setIdentifier('');setRange(blank);setSelected({...selected,id:''});setQuery(undefined);setError('');
  }
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(busy)return;
    event.currentTarget.querySelectorAll('details').forEach(d=>d.open=false);
    setSelected({...selected,id:''});setQuery(undefined);setError('');
    const value=normalize(identifier);
    if(auction && classify(value)!=='Documentos de identidad')return setError('Ingrese un número de documento válido.');
    if(classify(value)==='Por revisar')return setError('Ingrese un documento, CHIP o placa con formato válido.');
    if((range.to && range.from>range.to)||(range.endTo && range.endFrom>range.endTo))return setError('La fecha inicial debe ser anterior o igual a la fecha final.');
    setBusy(true);await delay();setBusy(false);
    if(value==='999999999')return setError('Ocurrió un error simulado. Puede realizar otra consulta.');
    setPage(1);setQuery({group,type,identifier:value,...range});
  }
  function dates(label:string,from:'from'|'endFrom',to:'to'|'endTo'){
    return <fieldset className="search-range"><legend>{label} <span>(opcional)</span></legend>
      <details onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))e.currentTarget.open=false}}
        onKeyDown={e=>{if(e.key==='Escape')e.currentTarget.open=false}}>
        <summary>{range[from]||range[to]?[date(range[from]),date(range[to])].join(' – '):'Rango de Fechas'}<Icon name="calendar-date"/></summary>
        <div className="date-pair">{[from,to].map((key,i)=><label key={key}>{i?'Hasta':'Desde'}
          <input type="date" value={range[key]} onChange={e=>setRange({...range,[key]:e.target.value})}/></label>)}</div>
      </details></fieldset>;
  }
  return <>
    <form className="search-panel" onSubmit={submit}>
      <h2>Consulta de {cards[index][5]}</h2>
      <p>{auction?'Búsqueda únicamente por número de documento. Las fechas aplican bajo las mismas condiciones de notificación por aviso.':'Complete los filtros obligatorios (*) para visualizar el historial de publicaciones y descargar el acto administrativo.'}</p>
      <div className="search-fields">
        <Field label="*Tipo de notificación"><select required value={type} onChange={e=>setType(e.target.value)}>
          <option value="" disabled hidden>Selecciona una opción</option>
          {choices.map(value=><option value={value} key={value}>{auction?'Notificación Remates Tributarios':value.replace('Resolución de facturación','Resolución Facturación')}</option>)}
        </select></Field>
        <Field label="*Número de documento"><input required value={identifier} onChange={e=>setIdentifier(e.target.value)} placeholder={auction?'Número de documento':'Documento, CHIP o placa'}/></Field>
        {dates('Fecha de publicación','from','to')}
        {!billing && dates('Fecha de despublicación','endFrom','endTo')}
      </div>
      <Feedback message={error} error/>
      <div className="find-actions"><button type="button" disabled={busy} onClick={clear}>Limpiar filtros</button><button disabled={busy}>{busy?'Buscando…':'Buscar'}</button></div>
    </form>
    {query && <section className="public-results">
      <h2 role="status">{results.length} registro(s) encontrado(s)</h2>
      {results.length ? <>
        <div className="table-frame" tabIndex={0}><table className="table public-table">
          <thead><tr>{['Vigencia','Fecha de Publicación','Fecha de Despublicación','Documentos'].map(text=><th key={text}>{text}</th>)}</tr></thead>
          <tbody>{results.slice((current-1)*size,current*size).map(row=><tr key={row.id}>
            <td>{row.year}</td><td>{date(row.start)}</td><td>{row.end?date(row.end):<span>No aplica</span>}</td>
            <td>{!!row.files.length && <button onClick={()=>setSelected({id:row.id,key:selected.key+1})}><Icon name="file-earmark-pdf-fill"/> Ver PDF {row.files.length>1 && '('+row.files.length+')'}</button>}
            {row.url && <a href={row.url} target="_blank" rel="noreferrer">Enlace adicional</a>}</td>
          </tr>)}</tbody>
        </table></div>
        {(results.length>1 || results[0].files.length>1) && <Pagination page={current} onPage={setPage} total={results.length} size={size}/>}
        {item && <DocumentsDialog key={selected.key} item={item} close={()=>setSelected({...selected,id:''})}/>}
      </>:<Empty>No se encontraron notificaciones para los datos ingresados.</Empty>}
    </section>}
  </>;
}

