// Datos para el listado
const adoptacionesEjemplo = [
    {
        id: 1,
        fechaPublicacion: '2025-09-01 12:00',
        fechaEntrega: '2025-09-02 15:00',
        comuna: 'Chillán',
        sector: 'Jardín del Este',
        cantidad: 1,
        tipo: 'gato',
        edad: '5 meses',
        nombreContacto: 'María Teresa',
        email: 'maria.teresa@email.com',
        totalFotos: 3,
        descripcion: 'Gatita muy cariñosa y dormilona, busca familia amorosa.',
        fotos: ['images/mia.jpg', 'images/mia2.jpg', 'images/mia3.jpg']
    },
    {
        id: 2,
        fechaPublicacion: '2025-08-30 19:00',
        fechaEntrega: '2025-08-31 10:00',
        comuna: 'Rancagua',
        sector: 'Población Urmeneta',
        cantidad: 1,
        tipo: 'gato',
        edad: '1 mes',
        nombreContacto: 'Leonor Miranda',
        email: 'leonor.miranda@email.com',
        totalFotos: 4,
        descripcion: 'Gatito muy travieso, necesita espacio y juguetes para correr y jugar.',
        fotos: ['images/tommy.png', 'images/tomi2.jfif', 'images/tomi3.jfif', 'images/tomi4.jfif']
    },
    {
        id: 3,
        fechaPublicacion: '2025-08-30 18:00',
        fechaEntrega: '2025-08-30 22:30',
        comuna: 'Peñalolén',
        sector: 'Quilín',
        cantidad: 1,
        tipo: 'perro',
        edad: '3 años',
        nombreContacto: 'Ana Pérez',
        email: 'ana.perez@email.com',
        totalFotos: 1,
        descripcion: 'Perro encontrado recientemente en la calle, parece tener 3 años, llevarlo a veterinario lo más pronto posible.',
        fotos: ["images/rito.png"]
    },
    {
        id: 4,
        fechaPublicacion: '2025-08-29 14:30',
        fechaEntrega: '2025-08-29 18:00',
        comuna: 'Olivar',
        sector: 'Olivar Bajo',
        cantidad: 3,
        tipo: 'gato',
        edad: '2 meses',
        nombreContacto: 'Luis Torres',
        email: 'luis.torres@email.com',
        totalFotos: 1,
        descripcion: 'Gatitos hermanos, ojalá poder llevárselos a los tres juntos.',
        fotos: ['images/gatos_olivar.jfif']
    },
    {
        id: 5,
        fechaPublicacion: '2025-08-29 10:15',
        fechaEntrega: '2025-08-31 14:00',
        comuna: 'Rancagua',
        sector: 'Baquedano',
        cantidad: 2,
        tipo: 'perro',
        edad: '4 años',
        nombreContacto: 'Patricia Silva',
        email: 'patricia.silva@email.com',
        totalFotos: 1,
        descripcion: 'Perro de 4 años y una perrita de 2 años, juguetones aunque un poco revoltosos. Vacunas al día. ',
        fotos: ['images/pucca_y_cholo.png']
    }
];


function inicializarListado() {
    // Solo ejecutar si estamos en la página de listado
    if (!document.getElementById('tabla-adopciones')) return;
    
    cargarListadoAdopciones();
}

function cargarListadoAdopciones() {
    const tbody = document.querySelector('#tabla-adopciones tbody');
    
    adoptacionesEjemplo.forEach(adopcion => {
        const fila = document.createElement('tr');
        fila.className = 'listado-item';
        fila.onclick = () => verDetalle(adopcion.id);
        
        fila.innerHTML = `
            <td>${adopcion.fechaPublicacion}</td>
            <td>${adopcion.fechaEntrega}</td>
            <td>${adopcion.comuna}</td>
            <td>${adopcion.sector}</td>
            <td>${adopcion.cantidad}</td>
            <td>${adopcion.tipo} ${adopcion.edad}</td>
            <td>${adopcion.nombreContacto}</td>
            <td>${adopcion.totalFotos}</td>
        `;
        
        tbody.appendChild(fila);
    });
}

function verDetalle(id) {
    // Redirigir a página de detalle con parámetro
    window.location.href = `detalle.html?id=${id}`;
}

// NUEVO
function inicializarDetalle() {
    if (!document.getElementById('contenido-detalle')) return;

    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const aviso = adoptacionesEjemplo.find(a => a.id === id);

    if (!aviso) {
        document.getElementById('contenido-detalle').innerHTML = "<p>Aviso no encontrado.</p>";
        return;
    }

    // Construir detalle
    const detalleHTML = `
        <p><strong>Fecha Publicación:</strong> ${aviso.fechaPublicacion}</p>
        <p><strong>Fecha Entrega:</strong> ${aviso.fechaEntrega}</p>
        <p><strong>Comuna:</strong> ${aviso.comuna}</p>
        <p><strong>Sector:</strong> ${aviso.sector}</p>
        <p><strong>Cantidad:</strong> ${aviso.cantidad}</p>
        <p><strong>Tipo y Edad:</strong> ${aviso.tipo} - ${aviso.edad}</p>
        <p><strong>Nombre Contacto:</strong> ${aviso.nombreContacto}</p>
        <p><strong>Email:</strong> ${aviso.email}</p>
        <p><strong>Descripción:</strong> ${aviso.descripcion}</p>
        <div id="fotos"></div>
    `;
    document.getElementById('contenido-detalle').innerHTML = detalleHTML;

    // Fotos miniatura (320x240)
    const fotosDiv = document.getElementById('fotos');
    aviso.fotos.forEach(src => {
        const img = document.createElement('img');
        img.src = src;
        img.className = "foto-mini";
        img.style.width = "320px";
        img.style.height = "240px";
        img.style.margin = "5px";
        img.style.cursor = "pointer";
        img.addEventListener("click", () => {
            document.getElementById("foto-ampliada").src = src;
            document.getElementById("modal-foto").style.display = "flex";
        });
        fotosDiv.appendChild(img);
    });

    // Botón cerrar modal
    document.getElementById("cerrar-foto").addEventListener("click", () => {
        document.getElementById("modal-foto").style.display = "none";
    });
}

// Actualizar DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
    inicializarListado();
    inicializarDetalle();
    console.log('Sistema de adopción de mascotas iniciado');
});