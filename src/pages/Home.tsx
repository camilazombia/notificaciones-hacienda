import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Feedback, Icon, Modal } from '../components/common/UI';
import { reset } from '../services/repository';
import { clearFiles } from '../services/documents';
export function Home() {
  const [confirm,setConfirm] = useState(false);
  const [feedback,setFeedback] = useState({text:'',error:false});
  const [busy,setBusy] = useState(false);
  async function restore() {
    if (busy) return;
    setBusy(true);
    setConfirm(false);
    try {
      await clearFiles();
      reset();
      sessionStorage.removeItem('admin-feedback');
      setFeedback({text:'Se restablecieron los datos de demostración.',error:false});
    } catch { setFeedback({text:'No se pudieron restablecer los datos.',error:true}); }
    finally { setBusy(false); }
  }
  return <main className="home"><div className="home-inner"><span className="home-mark"><Icon name="bell"/></span><p className="eyebrow">PROTOTIPO INTERACTIVO</p><h1>Portal de notificaciones</h1><p className="home-sub">Elija el entorno que desea explorar.</p>
  <div className="home-grid">
    <section><Icon name="folder-check"/><h2>Administración de notificaciones</h2><p>Cree, edite, publique y gestione las notificaciones de la Secretaría Distrital de Hacienda.</p><Link className="btn btn-primary" to="/admin/notificaciones">Ingresar al administrador</Link></section>
    <section><Icon name="search"/><h2>Consulta ciudadana</h2><p>Consulte notificaciones tributarias y de cobro mediante documento de identidad, CHIP o placa.</p><Link className="btn btn-outline-primary" to="/consulta">Ir a consulta ciudadana</Link></section>
  </div><button className="btn btn-link px-0 mt-3" disabled={busy} onClick={() => setConfirm(true)}><Icon name="arrow-counterclockwise"/> Restablecer datos de demostración</button>
  <Feedback message={feedback.text} error={feedback.error}/>
  {confirm && <Modal title="¿Restablecer la demostración?" body={<p>Se eliminarán los cambios y los PDF cargados en este navegador.</p>} action="Restablecer" close={() => setConfirm(false)} confirm={restore} danger/>}</div></main>;
}
