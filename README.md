# Notificaciones de Hacienda

Demo frontend con consulta ciudadana, administración, creación de notificaciones y auditoría.

## Abrir el proyecto

1. Extrae la carpeta del ZIP y abre `Notificaciones-Hacienda.code-workspace` en Visual Studio Code.
2. Abre `index.html` en el navegador. Mantén los archivos juntos para que se carguen los estilos y el JavaScript.
3. En el encabezado, selecciona **Administración** para crear, publicar o despublicar notificaciones. Desde allí puedes entrar a **Auditoría**.

También puedes servir esta carpeta con un servidor estático local. Usa la misma dirección en cada sesión para conservar los datos que guardes en ese navegador.

## Archivos

- `index.html` contiene las pantallas.
- `css/estilos.css` contiene los estilos e importa Work Sans y Montserrat.
- `js/notificaciones.js` contiene los flujos, la persistencia local y los datos de ejemplo.

## Datos para verificar el flujo

En la consulta ciudadana, busca **Tributarias → Aviso → 1020304050**. En una sesión nueva aparecen dos resultados. El primero permite abrir varios PDF.

Los datos editados y los documentos se guardan en el navegador que ejecuta la demo. Si ya usaste el HTML anterior, esa copia y el proyecto nuevo pueden tener almacenamientos independientes según la dirección desde la que los abras.
