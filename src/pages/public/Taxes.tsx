import { Link, useParams } from 'react-router-dom';
import { Icon } from '../../components/common/UI';
import { notices, PublicHeading, taxes } from '../../components/public/PublicHeading';
const sections = [
  {title:'Impuestos de Bogotá',id:'impuestos',icon:'bank',text:'Conozca los impuestos distritales, como el impuesto predial y el impuesto sobre vehículos automotores.'},
  {title:'Cobro',id:'cobro',icon:'cash-coin',text:'Consulte las notificaciones que se emiten en los procesos de cobro del Distrito.'},
  {title:'Notificaciones tributarias y de cobro',id:'notificaciones',icon:'bell',text:'Busque avisos y edictos por documento, CHIP o placa.'},
  {title:'Recursos y revocatorias',id:'recursos',icon:'file-earmark-text',text:'Los recursos permiten solicitar la revisión de decisiones administrativas en los casos previstos por la ley.'},
];
export function Taxes() {
  return <PublicHeading title="Impuestos y cobro"><p>Conoce información acerca de los impuestos distritales de Bogotá, las obligaciones tributarias y no tributarias y las notificaciones de las decisiones administrativas.</p>
  <div className="tax-cards">{sections.map(item => <Link to={item.id === 'notificaciones' ? notices : taxes + '/' + item.id} key={item.id}><Icon name={item.icon}/><strong>{item.title}</strong></Link>)}</div></PublicHeading>;
}
export function TaxTopic() {
  const {topic} = useParams();
  const item = sections.find(item => item.id === topic && item.id !== 'notificaciones');
  return <PublicHeading title={item?.title ?? 'Tema no encontrado'} trail={[[ 'Impuestos y cobro', taxes]]}>
    <p>{item?.text}</p><Link className="btn btn-primary" to={item ? notices : taxes}>{item ? 'Consultar notificaciones' : 'Volver a Impuestos y cobro'}</Link>
  </PublicHeading>;
}
