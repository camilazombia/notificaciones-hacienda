import { Link, Outlet, useSearchParams } from 'react-router-dom';
import { Icon } from '../components/common/UI';
import { notices, taxes } from '../components/public/PublicHeading';
import '@fontsource-variable/work-sans/index.css';
import '@fontsource-variable/montserrat/index.css';
import '@fontsource-variable/inter/index.css';

const identity = location.pathname.startsWith("/dist/") ? "/dist/identidad/" : "/identidad/";
const site = 'https://www.haciendabogota.gov.co/es/';
const policy = site+'sdh/politica-de-tratamiento-de-datos-personales-y-condiciones-de-uso-de-la-sede-electronica-de-la';
const channels = [
  ['Contáctanos a través de WhatsApp',site+'sdh/canal-virtual'],
  ['Agenda tu cita presencial o virtual','https://agenda.masin.co/'],
  ['Peticiones, quejas, reclamos y denuncias',site+'sdh/peticiones-quejas-reclamos-sugerencias-denuncias-solicitudes-y-felicitaciones'],
  ['Consulta el estado de tu PQRSD','https://bogota.gov.co/sdqs/'],
  ['Puntos de atención presencial al ciudadano',site+'sdh/atencion-presencial'],
  ['Medios de atención virtual',site+'sdh/canal-virtual'],
  ['Defensora de la ciudadanía',site+'sdh/defensora-de-la-ciudadania'],
  ['Denuncias por actos de corrupción','https://bogota.gov.co/sdqs/denuncias-por-actos-de-corrupcion']
];
const social = [
  ['facebook','@HaciendaBogota','https://www.facebook.com/HaciendaBogota'],
  ['instagram','@Hacienda_Bogota','https://www.instagram.com/hacienda_bogota/'],
  ['linkedin','Hacienda Bogotá','https://www.linkedin.com/company/secretaria-distrital-de-hacienda/'],
  ['twitter-x','@HaciendaBogota','https://x.com/HaciendaBogota'],
  ['youtube','@HaciendaBogota','https://www.youtube.com/@HaciendaBogota']
];
const legal = [
  ['Términos y condiciones',policy],['Políticas',policy],['Accesibilidad',site+'sdh/accesibilidad'],
  ['Videollamada en lengua de señas','https://agenda.masin.co/lenguaje-de-señas'],
  ['Mapa del sitio',site+'sdh/mapa-de-navegacion'],['Colaboradores Hacienda',site+'sdh/colaboradores-hacienda']
];
const email = [
  ['Radicación virtual de correspondencia','radicacionhaciendabogota@shd.gov.co'],
  ['Correo de notificaciones judiciales','notificacionesjudiciales@secretariajuridica.gov.co'],
  ['Acciones de tutela y acciones de cumplimiento','tutelaycumplimiento@shd.gov.co']
];

function Footer({search}:{search:boolean}){
  return <footer className="public-footer">
    <div className="public-width contact">
      <div className="seals"><img src={identity+"pie.jpg"} alt="Bogotá Secretaría de Hacienda"/><img src={identity+"certificado.png"} alt="Certificación ISO 9001:2015"/></div>
      <h2>Secretaría {search && "Distrital "}de Hacienda</h2><div className="nit">Nit. 899.999.061-9</div>
      <h3>Sede principal</h3>
      <div><strong>Dirección:</strong> carrera 30 n.° 25-90 - Bogotá, D. C.</div>
      <div><strong>Código postal:</strong> 111311</div>
      <div><strong>Horario de atención:</strong> lunes a viernes, 7:00 a. m. - 4:30 p. m.</div>
      <div><strong>Teléfono PBX:</strong> +57 601 338 50 00</div>
      <div><strong>Línea gratuita:</strong> 195</div>
      <div className="channels">{channels.map(([label,url])=><div key={label}><a href={url}>{label}</a></div>)}</div>
      {email.map(([label,address])=><div key={label}><strong>{label}: </strong><a href={'mailto:'+address}>{address}</a></div>)}
      <div className="social">{social.map(([icon,name,url])=><a href={url} key={icon} aria-label={icon+' '+name}><Icon name={icon}/>{name}</a>)}</div>
      <div className="legal">{legal.map(([label,url])=><a href={url} key={label}>{label}</a>)}</div>
    </div>
    <div className="gov-bottom"><div className="public-width"><img src={identity+"colombia.svg"} alt="Colombia"/><img src={identity+"gov.svg"} alt="GOV.CO"/></div></div>
  </footer>;
}

export function PublicLayout() {
  const [params]=useSearchParams();
  const search=params.has("consultar");
  return <div className={search ? "public-shell finder" : "public-shell"}><a className="skip" href="#contenido">Saltar al contenido</a>
    <header>
      <div className="public-ribbon"><div><img src={identity+"gov.svg"} alt="GOV.CO"/><Link to="/">Prototipo de demostración</Link><a href="https://www.gov.co/">Ir a GOV.CO</a></div></div>
      {search ? <div className="finder-header"><nav><a href={site}>Ir al sitio web</a><Link to={"?tema="+(params.get("tema") || "aviso")}>Volver al sitio web</Link></nav><strong>Secretaría de Hacienda</strong><img src={identity+"pie.jpg"} alt="Bogotá Secretaría de Hacienda"/></div> : <>
      <div className="public-header">
        <Link to={notices}><img src={identity+"pie.jpg"} alt="Bogotá"/>Secretaría de Hacienda</Link>
        <a href={site+'sdh/pagos-bogota'}><img src={identity+"pagos.svg"} alt=""/><span>Pagos Bogotá</span></a>
      </div>
      <nav className="district-menu" aria-label="Navegación ciudadana">
        <Link to="/consulta">Inicio</Link>
        <a href={site+'transparencia'}>Transparencia y acceso a la información pública</a>
        <a href={site+'atencion-y-servicios-a-la-ciudadania'}>Atención y servicio a la ciudadanía</a>
        <a href={site+'participa'}>Participa</a><Link to={taxes}>Impuestos<br/> y Cobro</Link>
        <a href={site+'hacienda-publica-y-economia'}>Hacienda pública y economía</a>
        <a href="https://oficinavirtual.shd.gov.co/">Oficina Virtual</a>
      </nav>
      <div className="campaign">🤝 Con tu aporte voluntario, recibe tu primer viaje gratis para el Metro de Bogotá</div>
    </>}</header>
    <main className="public-width public-content" id="contenido"><Outlet/></main>
    <Footer search={search}/>
  </div>;
}



