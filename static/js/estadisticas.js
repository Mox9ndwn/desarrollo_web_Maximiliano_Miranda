// Gráfico de líneas: Avisos por día
fetch('/api/estadisticas/avisos-por-dia')
    .then(response => response.json())
    .then(datos => {
        const ctx = document.getElementById('grafico-lineas').getContext('2d');
        
        const labels = datos.map(d => d.fecha);
        const values = datos.map(d => d.cantidad);
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Avisos de Adopción',
                    data: values,
                    borderColor: 'rgba(31, 157, 14, 1)',
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    tension: 0.1
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                },
                plugins: {
                    title: {
                        display: true,
                        text: 'Cantidad de avisos publicados por día'
                    }
                }
            }
        });
    })
    .catch(error => console.error('Error cargando gráfico de líneas:', error));


// Gráfico de torta: Gatos vs Perros
fetch('/api/estadisticas/avisos-por-tipo')
    .then(response => response.json())
    .then(datos => {
        const ctx = document.getElementById('grafico-torta').getContext('2d');
        
        const labels = datos.map(d => d.tipo.charAt(0).toUpperCase() + d.tipo.slice(1) + 's');
        const values = datos.map(d => d.cantidad);
        
        new Chart(ctx, {
            type: 'pie',
            data: {
                labels: labels,
                datasets: [{
                    data: values,
                    backgroundColor: [
                        'rgba(54, 162, 235, 0.8)',
                        'rgba(255, 159, 64, 0.8)',
                        
                    ],
                    borderColor: [
                        'rgb(54, 162, 235)',
                        'rgb(255, 159, 64)',
                        
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Distribución de avisos por tipo de mascota'
                    },
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    })
    .catch(error => console.error('Error cargando gráfico de torta:', error));


// Gráfico de barras: Avisos mensuales
fetch('/api/estadisticas/avisos-mensuales')
    .then(response => response.json())
    .then(datos => {
        const ctx = document.getElementById('grafico-barras').getContext('2d');
        
        // Procesar datos para agrupar por mes
        const mesesUnicos = [...new Set(datos.map(d => `${d.anio}-${String(d.mes).padStart(2, '0')}`))];
        
        const gatos = mesesUnicos.map(mes => {
            const registro = datos.find(d => `${d.anio}-${String(d.mes).padStart(2, '0')}` === mes && d.tipo === 'gato');
            return registro ? registro.cantidad : 0;
        });
        
        const perros = mesesUnicos.map(mes => {
            const registro = datos.find(d => `${d.anio}-${String(d.mes).padStart(2, '0')}` === mes && d.tipo === 'perro');
            return registro ? registro.cantidad : 0;
        });
        
        // Formatear etiquetas de meses
        const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
        const labels = mesesUnicos.map(m => {
            const [anio, mes] = m.split('-');
            return `${meses[parseInt(mes) - 1]} ${anio}`;
        });
        
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Gatos',
                        data: gatos,
                        backgroundColor: 'rgba(255, 159, 64, 0.8)',
                        borderColor: 'rgb(255, 159, 64)',
                        borderWidth: 1
                    },
                    {
                        label: 'Perros',
                        data: perros,
                        backgroundColor: 'rgba(54, 162, 235, 0.8)',
                        borderColor: 'rgb(54, 162, 235)',
                        borderWidth: 1
                    }
                ]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                },
                plugins: {
                    title: {
                        display: true,
                        text: 'Avisos de adopción por mes y tipo de mascota'
                    },
                    legend: {
                        position: 'top'
                    }
                }
            }
        });
    })
    .catch(error => console.error('Error cargando gráfico de barras:', error));