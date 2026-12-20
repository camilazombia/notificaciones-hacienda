import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../common/UI';
export const taxes = '/consulta/impuestos-y-cobro';
export const notices = '/consulta/notificaciones';
export function CategoriesLinks() {
  return <div className="category-links"><Link className="btn btn-primary" to={notices + '/tributarias'}>Notificaciones tributarias</Link><Link className="btn btn-primary" to={notices + '/cobro'}>Notificaciones de cobro</Link></div>;
}
export function PublicHeading({title,trail,children}:{title:string;trail?:[string,string][];children?:ReactNode}) {
  const [copied,setCopied] = useState('');
  const url = encodeURIComponent(window.location.href);
  const links = [
    ['Facebook','facebook','https://www.facebook.com/sharer/sharer.php?u=' + url],
    ['X','twitter-x','https://twitter.com/intent/tweet?url=' + url],
    ['WhatsApp','whatsapp','https://wa.me/?text=' + url],
    ['LinkedIn','linkedin','https://www.linkedin.com/sharing/share-offsite/?url=' + url],
  ];
  return <>
    <nav className="crumbs" aria-label="Ruta de navegación"><Link to="/consulta"><Icon name="buildings-fill"/> Inicio</Link>{trail?.map(([label,path]) => <Link key={path} to={path}>{label}</Link>)}<span aria-current="page">{title}</span></nav>
    <div className="public-intro">
      <div className="public-copy"><h1>{title}</h1>{children}</div>
      <aside className="share"><h2>Comparte este contenido en la red social de tu preferencia.</h2><div className="share-links">{links.map(([label,icon,href]) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={'Compartir en ' + label}><Icon name={icon}/><span>{label}</span></a>)}
        <button onClick={() => navigator.clipboard.writeText(window.location.href).then(() => setCopied('Enlace copiado.')).catch(() => setCopied('No se pudo copiar el enlace.'))}><Icon name="link-45deg"/><span>Copiar</span></button></div><span role="status">{copied}</span></aside>
    </div>
  </>;
}

