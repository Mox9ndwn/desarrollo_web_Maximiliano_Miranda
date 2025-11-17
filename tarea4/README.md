# desarrollo_web_Maximiliano_Miranda

Tarea 4:
- En esta tarea se implementa un sistema de evaluación de avisos de adopción utilizando Spring Boot con Java 25. La aplicación permite visualizar todos los avisos de adopción almacenados en la base de datos y calificarlos mediante un sistema de notas del 1 al 7, calculando y mostrando el promedio de evaluaciones de forma dinámica.

- Como se creó el proyecto desde cero en Spring Boot, esta implementación funciona de manera independiente al construido en las tareas anteriores, por lo que las pantallas entre ambos proyectos no están "conectadas" de forma muy directa. Sin embargo, aunque el código es independiente, sí comparten la misma base de datos MySQL, permitiendo evaluar los avisos ya existentes.

- Las notas se validan tanto en el cliente como en el servidor para garantizar completitud, donde se acepta únicamente valores enteros entre 1 y 7, incluyéndolos. Además el promedio se calcula dinámicamente, redondeando a un decimal. Muestra "-" si el aviso no presenta evaluaciones.

- Al igual que en la tarea anterior, se separó el JavaScript en un archivo independiente de su contraparte html por motivos de limpieza. Se conservó el CSS original de la tarea anterior, con estilos específicos adicionales para la tabla de evaluación.

- Para ejecutar el programa, se ejecutó el comando ".\mvnw.cmd spring-boot:run" desde la terminal en la raíz del proyecto.