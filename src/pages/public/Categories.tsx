import { Link, useSearchParams } from 'react-router-dom';
import { notices, PublicHeading, taxes } from '../../components/public/PublicHeading';
import { SearchForm } from '../../components/public/SearchForm';
import type { Group } from '../../types';
const tax = [
  ['¿Qué son notificaciones?', 'La Dirección Distrital de Impuestos de Bogotá comunica a los contribuyentes y responsables los actos administrativos que afectan sus obligaciones tributarias.', 'Conocer la decisión permite cumplirla o presentar el recurso que corresponda. La notificación da publicidad al acto y garantiza el debido proceso y el derecho de contradicción.'],
  ['Notificación personal','La autoridad informa directamente a la persona interesada o a quien esté autorizado para representarla.'],
  ['Notificación por correo','La Administración remite una copia del acto administrativo a la dirección que corresponda.'],
  ['Notificación subsidiaria','Cuando la notificación por el medio principal no puede efectuarse, puede aplicarse un medio subsidiario según el trámite.'],
  ['Notificación electrónica','La Administración utiliza los canales electrónicos previstos para comunicar el acto administrativo.'],
];
const descriptions = {
  aviso: [
    ['Notificación por Edicto', 'Es el medio de notificación subsidiario que consiste en la publicación en la página web de la Secretaría Distrital durante 10 días hábiles del contenido general del acto administrativo (Autos Inadmisorios de recursos, Fallos de Revocatoria Directa, Fallos que deciden recursos “Reconsideración y Reposición”) cuando no se efectúa su notificación personal, de conformidad con lo dispuesto en el artículo 565 del Estatuto Tributario Nacional y del artículo 256 del Decreto 517 de 2026.'],
    ['Notificación por Aviso', 'Es el medio de notificación subsidiario que se realiza cuando la notificación por correo físico y/o electrónico no es exitoso y que consiste en la publicación en el portal web de la Secretaría de Hacienda de Bogotá, conforme al contenido de los artículos 568 y 826 del Estatuto Tributario Nacional y el artículo 256 del Decreto 517 de 2026. Del mismo modo para los actos administrativos que no se logre establecer una dirección de notificación física o electrónica.']
  ],
  facturacion: [['Notificación Facturación', 'Corresponde a la publicación en la página web oficial de la Secretaría Distrital de Hacienda de los actos de determinación oficial del tributo mediante el sistema de facturación y sus respectivos edictos emplazatorios, garantizando el conocimiento oportuno por parte de los contribuyentes.']],
  remates: [['Notificación Remates', 'Corresponde a la publicación en la página web oficial de la Secretaría Distrital de Hacienda de los actos y avisos relacionados con diligencias de remate tributario. La búsqueda en este apartado se realiza únicamente por número de documento y las reglas de fechas aplican en las mismas condiciones de notificación por aviso.']]
};

function Category({group}:{group:Group}) {
  const [params, setParams] = useSearchParams();
  const isTax = group === 'Tributarias';
  const entries = [
    ...(isTax ? tax.map(([name,...text],i) => ({id:String(i),name,blocks:[[name,...text]]})) : []),
    {id:'aviso', name:'Notificación por aviso o edicto en página web', blocks:descriptions.aviso},
    isTax ? {id:'facturacion', name:'Notificación Facturación', blocks:descriptions.facturacion}
          : {id:'remates', name:'Notificación Remates', blocks:descriptions.remates}
  ];
  const active = entries.find(item => item.id === params.get('tema')) ?? entries[entries.length-2];
  const billing = active.id === 'facturacion';
  const auction = active.id === 'remates';
  const searchable = billing || auction || active.id === 'aviso';
  const searching = searchable && params.has('consultar');
  const title = billing ? 'Consulta de notificación facturación impuestos' : auction ? 'Consulta de notificaciones remates impuesto'
    : 'Consulta de notificaciones por aviso o edicto ' + (isTax ? 'impuestos' : 'cobro');
  const summary = billing ? 'Consulte los edictos emplazatorios y las resoluciones de facturación con el número de documento, CHIP o placa.'
    : auction ? 'Búsqueda únicamente por número de documento. Las fechas aplican bajo las mismas condiciones de notificación por aviso.'
    : 'Consulte las notificaciones ' + (isTax ? '' : 'de cobro ') + 'por aviso o edicto con el número de documento, CHIP o placa, y descargue el acto administrativo publicado.';
  if (searching) return <SearchForm initialGroup={group} mode={active.id}/>;
  return <>
    <PublicHeading title={isTax ? 'Notificaciones tributarias' : 'Notificaciones de cobro'} trail={[['Impuestos y cobro', taxes],['Notificaciones tributarias y de cobro', notices]]}>
      <div className="info-layout">
        <nav aria-label="Modalidades de notificación">{entries.map(item =>
          <button key={item.id} type="button" aria-controls="modalidad-notificacion" aria-pressed={item === active}
            onClick={() => setParams({tema:item.id},{preventScrollReset:true})}>{item.name}</button>)}</nav>
        <section id="modalidad-notificacion" aria-live="polite">
          {active.blocks.map(([name,...text]) => <article className="info-detail" key={name}>
            <h2>{name}:</h2>{text.map(p => <p key={p}>{p}</p>)}</article>)}
          {searchable && <article className={'query-card '+active.id}>
            <h2>{title}</h2><p>{summary}</p>
            <Link to={'?tema='+active.id+'&consultar=1'}>Consultar <i className="bi bi-box-arrow-up-right" aria-hidden="true"/></Link>
          </article>}
        </section>
      </div>
    </PublicHeading>

  </>;
}
export function TaxNotifications() {return <Category group="Tributarias"/>;}
export function CollectionNotifications() {return <Category group="De cobro"/>;}


