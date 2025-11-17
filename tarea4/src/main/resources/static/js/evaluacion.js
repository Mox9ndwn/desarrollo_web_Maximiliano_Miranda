/**
 * JavaScript para la página de evaluación de avisos
 * Maneja la evaluación asíncrona de avisos mediante AJAX
 */

/**
 * Función para evaluar un aviso
 * Solicita la nota al usuario y la envía al servidor vía fetch (AJAX)
 * @param {HTMLElement} button - Botón de evaluar que fue clickeado
 */
function evaluarAviso(button) {
    const avisoId = button.getAttribute('data-aviso-id');
    
    // Solicitar nota al usuario mediante prompt
    const notaStr = prompt('Ingrese una nota del 1 al 7 para este aviso:');
    
    // Validar que el usuario no canceló el prompt
    if (notaStr === null) {
        return;
    }
    
    // Convertir string a número entero
    const nota = parseInt(notaStr);
    
    // Validar que la nota esté en el rango correcto
    if (isNaN(nota) || nota < 1 || nota > 7) {
        alert('Error: La nota debe ser un número entero entre 1 y 7');
        return;
    }
    
    // Enviar nota al servidor usando fetch (AJAX)
    fetch('/api/nota', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            avisoId: parseInt(avisoId),
            nota: nota
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Actualizar el promedio en la tabla sin recargar la página
            actualizarPromedioEnTabla(avisoId, data.nuevoPromedio);
            
            // Mostrar mensaje de éxito
            const promedioTexto = data.nuevoPromedio !== null ? 
                data.nuevoPromedio.toFixed(1) : '-';
            alert('¡Nota agregada exitosamente! Nuevo promedio: ' + promedioTexto);
        } else {
            // Mostrar error del servidor
            alert('Error: ' + data.error);
        }
    })
    .catch(error => {
        console.error('Error al enviar nota:', error);
        alert('Error al enviar la nota. Por favor, intente nuevamente.');
    });
}

/**
 * Actualiza el promedio mostrado en la tabla para un aviso específico
 * @param {number} avisoId - ID del aviso
 * @param {number|null} nuevoPromedio - Nuevo promedio calculado
 */
function actualizarPromedioEnTabla(avisoId, nuevoPromedio) {
    const promedioElement = document.getElementById('promedio-' + avisoId);
    
    if (promedioElement) {
        if (nuevoPromedio !== null) {
            promedioElement.innerHTML = 
                '<span class="nota-promedio">' + 
                nuevoPromedio.toFixed(1) + 
                '</span>';
        } else {
            promedioElement.innerHTML = 
                '<span class="sin-nota">-</span>';
        }
    }
}