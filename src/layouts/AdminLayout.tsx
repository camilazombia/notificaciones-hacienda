import { Link, NavLink, Outlet } from 'react-router-dom';
import { actor } from '../data/mock';
import { Icon } from '../components/common/UI';
const identity = location.pathname.startsWith("/dist/") ? "/dist/identidad/" : "/identidad/";
export function AdminLayout() {
  return <div className="admin-shell"><a className="skip" href="#contenido">Saltar al contenido</a>
    <div className="admin-ribbon"><Link to="/"><img src={identity+"gov.svg"} alt="GOV.CO · Entornos de demostración"/></Link><a href="https://www.gov.co/" target="_blank" rel="noreferrer">Ir a GOV.CO</a></div>
    <header className="admin-header">
      <Link className="brand" to="/admin/notificaciones"><img src={identity+"pie.jpg"} alt="Bogotá Secretaría de Hacienda"/></Link>
      <nav aria-label="Administración"><NavLink to="/admin/notificaciones">Notificaciones</NavLink><NavLink to="/admin/auditoria">Auditoría</NavLink></nav>
      <div className="session"><span className="avatar">LG</span><span><small>Bienvenido(a)</small><strong>{actor}</strong></span><Link to="/" onClick={() => sessionStorage.removeItem('admin-feedback')}>Cerrar Sesión <Icon name="box-arrow-right"/></Link></div>
    </header>
    <main id="contenido"><Outlet/></main>
  </div>;
}

