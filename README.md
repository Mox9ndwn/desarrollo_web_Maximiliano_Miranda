# desarrollo_web_Maximiliano_Miranda

Tarea 3:
- En esta tercera parte se incorporaron las funcionalidades relacionadas con las estadísticas y comentarios (junto con sus validaciones) para los avisos de adopción. Los gráficos fueron implementados de forma asíncrona mediante fetch() desde endpoints de tipo (/api/estadisticas/*). Además, tanto la carga como el envío de comentarios también se implementaron con fetch().

- Los códigos JavaScript de estadísticas y detalle fueron separados en archivos externos dentro de static/js/ para mantener a sus contrapartes html más limpias.

- Se utilizó la librería Chart.js para la parte de estadísticas, debido a su simplicidad de implementación.

- Probablemente habría sido bueno poblar la base de datos con datos "ficticios" para mostrar de mejor forma el dinamismo de los gráficos, pero no alcancé a hacerlo.