// ========================================
// CONFIGURACIÓN PARA FORMULARIO DE ADOPCIÓN
// ========================================

let contadorFotos = 1;
const maxFotos = 5;

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Solo ejecutar si estamos en la página de agregar
    const formulario = document.getElementById('formulario-adopcion');
    if (!formulario) return;
    
    inicializarFormulario();
});

function inicializarFormulario() {
    // Inicializar fecha por defecto (fecha actual + 3 horas)
    const fechaEntrega = document.getElementById('fecha-entrega');
    if (fechaEntrega && !fechaEntrega.value) {
        const ahora = new Date();
        ahora.setHours(ahora.getHours() + 3);
        const fechaFormateada = ahora.toISOString().slice(0, 16);
        fechaEntrega.value = fechaFormateada;
    }

    setupFormularioEventListeners();
}

function setupFormularioEventListeners() {
    // Manejar métodos de contacto adicionales
    const contactarPor = document.getElementById('contactar-por');
    if (contactarPor) {
        contactarPor.addEventListener('change', function() {
            const contactoExtra = document.getElementById('contacto-extra');
            if (this.value) {
                contactoExtra.style.display = 'block';
            } else {
                contactoExtra.style.display = 'none';
            }
        });
    }

    // Agregar más fotos
    const btnAgregarFoto = document.getElementById('agregar-foto');
    if (btnAgregarFoto) {
        btnAgregarFoto.addEventListener('click', function() {
            if (contadorFotos < maxFotos) {
                const fotosContainer = document.getElementById('fotos-container');
                const nuevaFoto = document.createElement('div');
                nuevaFoto.className = 'foto-container';
                nuevaFoto.innerHTML = '<input type="file" name="fotos" accept="image/*" class="foto-input">';
                fotosContainer.appendChild(nuevaFoto);
                contadorFotos++;
                
                if (contadorFotos >= maxFotos) {
                    this.style.display = 'none';
                }
            }
        });
    }

    // Envío del formulario con confirmación
    const formulario = document.getElementById('formulario-adopcion');
    const modalConfirmacion = document.getElementById('modal-confirmacion');
    const btnConfirmarSi = document.getElementById('confirmar-si');
    const btnConfirmarNo = document.getElementById('confirmar-no');
    
    if (formulario && modalConfirmacion) {
        formulario.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevenir envío directo
            
            // Validaciones del lado del cliente (opcional, el servidor también valida)
            if (validarFormularioCliente()) {
                // Mostrar modal de confirmación
                modalConfirmacion.style.display = 'flex';
            }
        });

        // Confirmar SÍ - Enviar formulario real
        if (btnConfirmarSi) {
            btnConfirmarSi.addEventListener('click', function() {
                modalConfirmacion.style.display = 'none';
                // Enviar el formulario realmente
                formulario.submit();
            });
        }

        // Confirmar NO - Cerrar modal
        if (btnConfirmarNo) {
            btnConfirmarNo.addEventListener('click', function() {
                modalConfirmacion.style.display = 'none';
            });
        }
    }
}

// Validación básica del lado del cliente
function validarFormularioCliente() {
    let errores = [];
    
    // Validar región
    const region = document.getElementById('region');
    if (!region.value) {
        errores.push('Debe seleccionar una región');
        mostrarError('region', 'Debe seleccionar una región');
    } else {
        limpiarError('region');
    }
    
    // Validar comuna
    const comuna = document.getElementById('comuna');
    if (!comuna.value) {
        errores.push('Debe seleccionar una comuna');
        mostrarError('comuna', 'Debe seleccionar una comuna');
    } else {
        limpiarError('comuna');
    }
    
    // Validar nombre
    const nombre = document.getElementById('nombre');
    if (!nombre.value.trim() || nombre.value.trim().length < 3) {
        errores.push('El nombre debe tener al menos 3 caracteres');
        mostrarError('nombre', 'El nombre debe tener al menos 3 caracteres');
    } else {
        limpiarError('nombre');
    }
    
    // Validar email
    const email = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value)) {
        errores.push('Ingrese un email válido');
        mostrarError('email', 'Ingrese un email válido');
    } else {
        limpiarError('email');
    }
    
    // Validar tipo
    const tipo = document.getElementById('tipo');
    if (!tipo.value) {
        errores.push('Debe seleccionar el tipo de mascota');
        mostrarError('tipo', 'Debe seleccionar el tipo de mascota');
    } else {
        limpiarError('tipo');
    }
    
    // Validar cantidad
    const cantidad = document.getElementById('cantidad');
    if (!cantidad.value || parseInt(cantidad.value) < 1) {
        errores.push('La cantidad debe ser mayor a 0');
        mostrarError('cantidad', 'La cantidad debe ser mayor a 0');
    } else {
        limpiarError('cantidad');
    }
    
    // Validar edad
    const edad = document.getElementById('edad');
    if (!edad.value || parseInt(edad.value) < 1) {
        errores.push('La edad debe ser mayor a 0');
        mostrarError('edad', 'La edad debe ser mayor a 0');
    } else {
        limpiarError('edad');
    }
    
    // Validar unidad de edad
    const unidadEdad = document.getElementById('unidad-edad');
    if (!unidadEdad.value) {
        errores.push('Debe seleccionar la unidad de edad');
        mostrarError('unidad-edad', 'Debe seleccionar la unidad de edad');
    } else {
        limpiarError('unidad-edad');
    }
    
    // Validar fecha de entrega
    const fechaEntrega = document.getElementById('fecha-entrega');
    if (!fechaEntrega.value) {
        errores.push('Debe ingresar la fecha de entrega');
        mostrarError('fecha-entrega', 'Debe ingresar la fecha de entrega');
    } else {
        limpiarError('fecha-entrega');
    }
    
    // Validar fotos
    const fotosInputs = document.querySelectorAll('.foto-input');
    let hayFotos = false;
    fotosInputs.forEach(input => {
        if (input.files.length > 0) {
            hayFotos = true;
        }
    });
    
    if (!hayFotos) {
        errores.push('Debe agregar al menos una foto');
        mostrarError('fotos', 'Debe agregar al menos una foto');
    } else {
        limpiarError('fotos');
    }
    
    return errores.length === 0;
}

function mostrarError(campo, mensaje) {
    const errorDiv = document.getElementById(`error-${campo}`);
    if (errorDiv) {
        errorDiv.textContent = mensaje;
    }
}

function limpiarError(campo) {
    const errorDiv = document.getElementById(`error-${campo}`);
    if (errorDiv) {
        errorDiv.textContent = '';
    }
}