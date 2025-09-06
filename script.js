// Datos de comunas por región
const comunasPorRegion = {
    'valparaiso': ['Casablanca', 'Concón', 'Olmué', 'Quilpué', 'Quintero', 'Valparaíso', 'Viña del Mar', 'Villa Alemana'],
    'rm': ['Buin', 'Estación Central', 'La Florida', 'Las Condes', 'Maipú', 'Peñalolén', 'Providencia', 'Puente Alto', 'San Bernardo', 'Santiago', 'Ñuñoa'],
    'ohiggins': ['Chimbarongo', 'Codegua', 'Doñihue', 'Machalí', 'Olivar', 'Pichilemu', 'Rancagua', 'Rengo', 'Requínoa', 'San Fernando'],
    'nuble': ['Bulnes', 'Chillán', 'Cobquecura', 'Coihueco', 'Pinto', 'Portezuelo', 'Quillón', 'Quirihue', 'San Carlos', 'Yungay'],
    'biobio': ['Chiguayante', 'Concepción', 'Coronel', 'Laja', 'Los Ángeles', 'San Pedro de la Paz', 'Talcahuano', 'Tomé'],
    'araucania': ['Angol', 'Collipulli', 'Lautaro', 'Pitrufquén', 'Pucón', 'Purén', 'Temuco', 'Villarrica']
};

// Formulario de Adopción //

// Variables contador de fotos
let contadorFotos = 1;
const maxFotos = 5;


function inicializarFormulario() {
    // Solo ejecutar si estamos en la página de agregar aviso
    if (!document.getElementById('formulario-adopcion')) return;

    // Inicializar fecha por defecto
    const fechaEntrega = document.getElementById('fecha-entrega');
    const ahora = new Date();
    ahora.setHours(ahora.getHours() + 3);   // (fecha actual + 3 horas)
    const fechaFormateada = ahora.toISOString().slice(0, 16);
    fechaEntrega.value = fechaFormateada;

    // Event listeners
    setupFormularioEventListeners();
}

// Configurar event listeners del formulario
function setupFormularioEventListeners() {
    // Cambio de región para actualizar comunas
    document.getElementById('region').addEventListener('change', function() {
        const regionSeleccionada = this.value;
        const selectComuna = document.getElementById('comuna');
        
        // Limpiar opciones existentes
        selectComuna.innerHTML = '<option value="">Seleccione una comuna</option>';
        
        if (regionSeleccionada && comunasPorRegion[regionSeleccionada]) {
            comunasPorRegion[regionSeleccionada].forEach(comuna => {
                const option = document.createElement('option');
                option.value = comuna.toLowerCase();
                option.textContent = comuna;
                selectComuna.appendChild(option);
            });
        }
    });

    // Manejar métodos de contacto adicionales
    document.getElementById('contactar-por').addEventListener('change', function() {
        const contactoExtra = document.getElementById('contacto-extra');
        if (this.value) {
            contactoExtra.style.display = 'block';
        } else {
            contactoExtra.style.display = 'none';
        }
    });

    // Agregar más fotos
    document.getElementById('agregar-foto').addEventListener('click', function() {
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

    // Envío del formulario
    document.getElementById('formulario-adopcion').addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validarFormulario()) {
            document.getElementById('modal-confirmacion').style.display = 'flex';
        }
    });

    // Confirmaciones
    document.getElementById('confirmar-si').addEventListener('click', function() {
        document.getElementById('modal-confirmacion').style.display = 'none';
        document.getElementById('formulario-adopcion').style.display = 'none';
        document.getElementById('mensaje-exito').style.display = 'block';
    });

    document.getElementById('confirmar-no').addEventListener('click', function() {
        document.getElementById('modal-confirmacion').style.display = 'none';
    });

    document.getElementById('volver-portada').addEventListener('click', function() {
        window.location.href = 'index.html';
    });
}

// Funciones de validación //

// Validación de campo obligatorio
function validarCampoObligatorio(id, mensaje) {
    const campo = document.getElementById(id);
    const error = document.getElementById(`error-${id}`);
    
    if (!campo.value.trim()) {
        error.textContent = mensaje;
        return false;
    } else {
        error.textContent = '';
        return true;
    }
}

function validarLongitud(id, min, max, nombre) {
    const campo = document.getElementById(id);
    const error = document.getElementById(`error-${id}`);
    const valor = campo.value.trim();
    
    if (valor && (valor.length < min || valor.length > max)) {
        error.textContent = `${nombre} debe tener entre ${min} y ${max} caracteres.`;
        return false;
    } else {
        error.textContent = '';
        return true;
    }
}

// Validación email
function validarEmail() {
    const email = document.getElementById('email');
    const error = document.getElementById('error-email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email.value.trim()) {
        error.textContent = 'El email es obligatorio.';
        return false;
    }
    
    if (!emailRegex.test(email.value)) {
        error.textContent = 'Ingrese un email válido.';
        return false;
    }
    
    if (email.value.length > 100) {
        error.textContent = 'El email no puede tener más de 100 caracteres.';
        return false;
    }
    
    error.textContent = '';
    return true;
}

// Validación formato de núm celular
function validarCelular() {
    const celular = document.getElementById('celular');
    const error = document.getElementById('error-celular');
    const celularRegex = /^\+569\.\d{8}$/;
    
    if (celular.value.trim() && !celularRegex.test(celular.value)) {
        error.textContent = 'El formato debe ser +569.12345678';
        return false;
    }
    
    error.textContent = '';
    return true;
}

function validarFecha() {
    const fechaEntrega = document.getElementById('fecha-entrega');
    const error = document.getElementById('error-fecha-entrega');
    
    if (!fechaEntrega.value) {
        error.textContent = 'La fecha de entrega es obligatoria.';
        return false;
    }

    const fechaSeleccionada = new Date(fechaEntrega.value);
    const fechaMinima = new Date();
    fechaMinima.setHours(fechaMinima.getHours() + 3);
    
    if (fechaSeleccionada < fechaMinima) {
        error.textContent = 'La fecha debe ser al menos 3 horas después de ahora.';
        return false;
    }
    
    error.textContent = '';
    return true;
}

function validarFotos() {
    const fotosInputs = document.querySelectorAll('.foto-input');
    const error = document.getElementById('error-fotos');
    let hayFotos = false;
    
    fotosInputs.forEach(input => {
        if (input.files.length > 0) {
            hayFotos = true;
        }
    });
    
    if (!hayFotos) {
        error.textContent = 'Debe agregar al menos una foto.';
        return false;
    }
    
    error.textContent = '';
    return true;
}

function validarContacto() {
    const contactarPor = document.getElementById('contactar-por');
    const contactoId = document.getElementById('contacto-id');
    const error = document.getElementById('error-contacto');
    
    if (contactarPor.value && (!contactoId.value || contactoId.value.length < 4)) {
        error.textContent = 'Debe ingresar un ID o URL de contacto válido (mínimo 4 caracteres).';
        return false;
    }
    
    error.textContent = '';
    return true;
}

// Validar formulario completo
function validarFormulario() {
    let esValido = true;
    
    // Validaciones obligatorias
    esValido &= validarCampoObligatorio('region', 'Debe seleccionar una región.');
    esValido &= validarCampoObligatorio('comuna', 'Debe seleccionar una comuna.');
    esValido &= validarCampoObligatorio('nombre', 'El nombre es obligatorio.');
    esValido &= validarLongitud('nombre', 3, 200, 'El nombre');
    esValido &= validarEmail();
    esValido &= validarCelular();
    esValido &= validarCampoObligatorio('tipo', 'Debe seleccionar el tipo de mascota.');
    esValido &= validarCampoObligatorio('cantidad', 'La cantidad es obligatoria.');
    esValido &= validarCampoObligatorio('edad', 'La edad es obligatoria.');
    esValido &= validarCampoObligatorio('unidad-edad', 'Debe seleccionar la unidad de edad.');
    esValido &= validarFecha();
    esValido &= validarFotos();
    esValido &= validarContacto();
    
    // Validar que cantidad y edad sean números positivos
    const cantidad = document.getElementById('cantidad');
    if (cantidad.value && cantidad.value < 1) {
        document.getElementById('error-cantidad').textContent = 'La cantidad debe ser mayor a 0.';
        esValido = false;
    }
    
    const edad = document.getElementById('edad');
    if (edad.value && edad.value < 1) {
        document.getElementById('error-edad').textContent = 'La edad debe ser mayor a 0.';
        esValido = false;
    }
    
    return esValido;
}


// Ejecutar cuando la página esté completamente cargada
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar según la página actual
    inicializarFormulario();
    
    console.log('Sistema de adopción de mascotas iniciado :D');
});