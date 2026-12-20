import { CategoriesLinks, PublicHeading, taxes } from '../../components/public/PublicHeading';

export function NotificationSearch() {
  return <PublicHeading title="Notificaciones tributarias y de cobro" trail={[['Impuestos y cobro', taxes]]}>
    <p>La notificación es una actuación mediante la cual la Secretaría de Hacienda de Bogotá pone en conocimiento de los contribuyentes las decisiones de la Administración.</p>
    <p>Por consiguiente, gracias a la notificación, la Entidad garantiza el conocimiento de la existencia de un proceso de discusión tributaria, de cobro coactivo o de cualquier actuación administrativa.</p>
    <p>Así las cosas, invitamos a todos los contribuyentes a conocer el estado de los procesos administrativos <strong>consultando con su número de identificación</strong>, accediendo por los botones de consulta específica de Notificaciones Tributarias o Notificaciones de Cobro.</p>
    <CategoriesLinks/>
  </PublicHeading>;
}
