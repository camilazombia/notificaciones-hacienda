import { createBrowserRouter, createHashRouter, Link, ScrollRestoration, Outlet, useParams } from 'react-router-dom';
import { AdminLayout } from '../layouts/AdminLayout';
import { PublicLayout } from '../layouts/PublicLayout';
import { Notifications } from '../pages/admin/Notifications';
import { AuditLog } from '../pages/admin/AuditLog';
import { CreateNotification } from '../pages/admin/CreateNotification';
import { EditNotification } from '../pages/admin/EditNotification';
import { Taxes, TaxTopic } from '../pages/public/Taxes';
import { NotificationSearch } from '../pages/public/NotificationSearch';
import { TaxNotifications, CollectionNotifications } from '../pages/public/Categories';
import { Home } from '../pages/Home';
function EditRoute() {
  const {id} = useParams();
  return <EditNotification key={id} id={id!}/>;
}
const createRouter = location.pathname.startsWith('/dist/') ? createHashRouter : createBrowserRouter;
export const router = createRouter([{element:<><Outlet/><ScrollRestoration/></>,children:[
  {index:true,element:<Home/>},
  {path:'admin',element:<AdminLayout/>,children:[
    {index:true,element:<Notifications/>},{path:'notificaciones',element:<Notifications/>},
    {path:'notificaciones/nueva',element:<CreateNotification/>},{path:'notificaciones/:id/editar',element:<EditRoute/>},
    {path:'auditoria',element:<AuditLog/>},
  ]},
  {path:'consulta',element:<PublicLayout/>,children:[
    {index:true,element:<Taxes/>},{path:'impuestos-y-cobro',element:<Taxes/>},{path:'impuestos-y-cobro/:topic',element:<TaxTopic/>},
    {path:'notificaciones',element:<NotificationSearch/>},
    {path:'notificaciones/tributarias',element:<TaxNotifications/>},{path:'notificaciones/cobro',element:<CollectionNotifications/>},
  ]},
  {path:'*',element:<main className="container py-5"><h1>Página no encontrada</h1><Link to="/">Volver al inicio</Link></main>},
]}]);

