// Función para cargar comentarios
function cargarComentarios() {
    fetch(`/api/comentarios/${avisoId}`)
        .then(response => response.json())
        .then(comentarios => {
            const container = document.getElementById('comentarios-container');
            
            if (comentarios.length === 0) {
                container.innerHTML = '<p class="no-comentarios">Todavía no hay comentarios...</p>';
                return;
            }
            
            let html = '';
            comentarios.forEach(c => {
                html += `
                    <div class="comentario-item">
                        <div class="comentario-header">
                            <strong>${escapeHtml(c.nombre)}</strong>
                            <span class="comentario-fecha">${c.fecha}</span>
                        </div>
                        <div class="comentario-texto">${escapeHtml(c.texto)}</div>
                    </div>
                `;
            });
            
            container.innerHTML = html;
        })
        .catch(error => {
            console.error('Error cargando comentarios:', error);
            document.getElementById('comentarios-container').innerHTML = 
                '<p class="error">Error al cargar comentarios</p>';
        });
}


// Función para agregar comentario
document.getElementById('form-comentario').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Limpiar errores previos
    document.getElementById('error-comentario-nombre').textContent = '';
    document.getElementById('error-comentario-texto').textContent = '';
    
    const nombre = document.getElementById('comentario-nombre').value.trim();
    const texto = document.getElementById('comentario-texto').value.trim();
    
    // Validación del lado del cliente
    let hayErrores = false;
    
    if (nombre.length < 3) {                                                // Mínima cantidad de caracteres para nombre
        document.getElementById('error-comentario-nombre').textContent = 
            'El nombre debe tener al menos 3 caracteres';
        hayErrores = true;
    }
    
    if (texto.length < 5) {                                                 // Mínima cantidad de caracteres para comentario
        document.getElementById('error-comentario-texto').textContent = 
            'El comentario debe tener al menos 5 caracteres';
        hayErrores = true;
    }
    
    if (hayErrores) return;
    
    // Enviar comentario al servidor
    fetch('/api/comentarios/agregar', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            nombre: nombre,
            texto: texto,
            aviso_id: avisoId
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Limpiar formulario
            document.getElementById('comentario-nombre').value = '';
            document.getElementById('comentario-texto').value = '';
            
            // Recargar comentarios
            cargarComentarios();
            
            // Mostrar mensaje de éxito
            alert('Comentario agregado');
        } else {
            // Mostrar errores del servidor
            if (data.errores) {
                if (data.errores.nombre) {
                    document.getElementById('error-comentario-nombre').textContent = data.errores.nombre;
                }
                if (data.errores.texto) {
                    document.getElementById('error-comentario-texto').textContent = data.errores.texto;
                }
            }
        }
    })
    .catch(error => {
        console.error('Error agregando comentario:', error);
        alert('Error al agregar el comentario. Por favor, intente nuevamente.');
    });
});


// Escapado de caracteres HTML especiales para prevenir ataques
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}



// Funciones para ampliar foto
function ampliarFoto(src) {
    const modal = document.getElementById('modal-foto');
    const img = document.getElementById('foto-ampliada');
    img.src = src;
    modal.style.display = 'flex';
}

document.getElementById('cerrar-foto').onclick = function() {
    document.getElementById('modal-foto').style.display = 'none';
};

document.getElementById('modal-foto').onclick = function(e) {
    if (e.target === this) {
        this.style.display = 'none';
    }
};

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.getElementById('modal-foto').style.display = 'none';
    }
});

// Cargar comentarios al cargar la página
cargarComentarios();