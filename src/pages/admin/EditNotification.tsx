import { Link } from 'react-router-dom';
import { NoticeEditor } from '../../components/admin/NoticeEditor';
import { useRepository } from '../../services/repository';
export function EditNotification({id}:{id:string}) {
  const {notices} = useRepository();
  const notice = notices.find(item => item.id === id);
  return notice ? <NoticeEditor initial={notice} editing/> : <section className="admin-width workspace"><h1>Notificación no encontrada</h1><Link to="/admin/notificaciones">Volver a notificaciones</Link></section>;
}
