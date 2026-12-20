# Portal de notificaciones

Prototipo local con un portal administrativo y otro ciudadano. Ambos operan sobre los mismos registros ficticios.

## Ejecutar

Requiere Node.js 22 o compatible con Vite 6.

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run build
```

En macOS, Linux o una terminal donde npm funcione directamente, use `npm` en lugar de `npm.cmd`. Abra la dirección local que imprime Vite. Para servir la compilación con otro servidor estático, configure la redirección de las rutas de la SPA a `index.html`.

## Rutas

| Ruta | Pantalla |
| --- | --- |
| `/` | Selector de portales y restablecimiento |
| `/admin`, `/admin/notificaciones` | Administración y filtros |
| `/admin/notificaciones/nueva` | Crear notificación |
| `/admin/notificaciones/:id/editar` | Editar notificación |
| `/admin/auditoria` | Registro de auditoría y exportación CSV |
| `/consulta`, `/consulta/impuestos-y-cobro` | Impuestos y cobro |
| `/consulta/impuestos-y-cobro/{impuestos,cobro,recursos}` | Páginas informativas |
| `/consulta/notificaciones` | Consulta general |
| `/consulta/notificaciones/tributarias` | Modalidades y consulta tributaria |
| `/consulta/notificaciones/cobro` | Modalidades y consulta de cobro |

## Probar el flujo

- Para probar paginación y descargas PDF y ZIP, consulte **Tributarias → Aviso → 900000001**. También funcionan `AAA0001TEST` y `ABC123`. El valor ficticio `999999999` reproduce un error de consulta.
- Cree una notificación y guárdela como borrador. Ábrala para editar, complete sus datos, agregue un identificador ficticio como `000123456` y adjunte un PDF. Use **Publicar** y confirme. Consulte por la misma clase, tipo e identificación.
- Despublique el registro y repita la consulta. Abra **Auditoría** para revisar la creación, edición, publicación y despublicación. La exportación CSV incluye los eventos filtrados.
- Una publicación futura figura como **Programada**. La consulta usa las fechas de Bogotá y excluye la fecha de despublicación. En la página inicial, **Restablecer datos de demostración** devuelve el prototipo a sus datos iniciales.

## Estructura

- `src/app` contiene el arranque y el enrutador.
- `src/layouts` y `src/pages` contienen las dos navegaciones y sus pantallas.
- `src/components` contiene los componentes comunes, administrativos, públicos y de formularios.
- `src/services`, `src/data`, `src/types` y `src/utils` contienen la persistencia, los datos iniciales, los modelos y las reglas.
- `src/styles` contiene las variables y los estilos generales y de cada portal.

## Alcance de la demostración

La sesión administrativa es simulada. LocalStorage conserva registros y auditoría e IndexedDB conserva el contenido de los PDF en el mismo navegador y origen. El navegador puede eliminar esos datos. La auditoría es de solo lectura dentro de la interfaz. Los formatos de identificación son heurísticas de demostración. La identidad gráfica del prototipo es propia y los enlaces institucionales llevan a los sitios oficiales.
