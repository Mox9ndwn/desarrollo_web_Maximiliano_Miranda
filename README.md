# desarrollo_web_Maximiliano_Miranda

El proyecto corresponde al prototipo de una aplicación web para la gestión de adopción de mascotas, de nombre preliminar AdoptNet.

Tarea 1:
Cuenta con la siguiente estructura:
- index.html: Pantalla de inicio con mensaje de bienvenida, menú de navegación y tabla no interactuable con los últimos avisos de adopción.
- agregar.html: Formulario para agregar un aviso de adopción, con validaciones por separado en JavaScript.
- listado.html: Muestra un listado de avisos interactuables en una tabla.
- detalle.html: Muestra el detalle de un aviso seleccionado desde el listado anterior.
- estadisticas.html: Contiene gráficos estáticos para las estadísticas.
- styles.css: Estilo general de la aplicación.
- script.js: Lógica del formulario y validaciones.
- listado.js: Datos de ejemplo y lógica para mostrar listado y detalle.

Otras decisiones de diseño y notas se tienen que:
- Los avisos son datos inventados, que están definidos en un arreglo en uno de los archivos JS.
- En función de los datos, se entiende que los avisos están actualizados hasta el día 1 de Septiembre de 2025.
- Eelgí separar las pantallas en distintos archivos html, puesto que se me simplificaba un poco más la navegación.
- Las fotos son de ejemplo y deben estar en la carpeta "/images".
- Los gráficos se implementaron como imágenes estáticas, intentando coincidir con los datos inventados anteriormente.
- No están implementadas todas las regiones y comunas en el formulario.
- Iba originalmente implementar radio buttons a alguans opciones en el formulario, pero me quedé atascado un tiempo, así que queda pendiente.

Tarea 2:

- Me guié con el video del auxiliar para la instalación y configuración de MySQL, por lo que no me dí cuenta que tenía que haber usado ccredenciales específicas (específicamente para username y password). Por ende, al conectar server quedó con las siguientes credenciales:
Host: localhost, Name: tarea2, Port: 3306, Username: root, y Password: pass .