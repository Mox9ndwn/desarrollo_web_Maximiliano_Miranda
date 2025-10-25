from flask import Flask, render_template, request, redirect, url_for, flash, jsonify
from werkzeug.utils import secure_filename
import os
from datetime import datetime
from database import db, init_db
from models import Region, Comuna, AvisoAdopcion, Foto, ContactarPor
from validators import ValidadorFormulario

app = Flask(__name__)
app.config['SECRET_KEY'] = 'tu_clave_secreta_aqui_cambiar_en_produccion'

# Configuración de uploads
# Usar path absoluto para evitar problemas
import pathlib
BASE_DIR = pathlib.Path(__file__).parent.resolve()
UPLOAD_FOLDER = BASE_DIR / 'static' / 'uploads' / 'adopciones'

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'webp'}
app.config['UPLOAD_FOLDER'] = str(UPLOAD_FOLDER)
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max

# Crear carpeta de uploads si no existe
UPLOAD_FOLDER.mkdir(parents=True, exist_ok=True)
print(f"Carpeta de uploads: {UPLOAD_FOLDER}")
print(f"¿Existe? {UPLOAD_FOLDER.exists()}")

# Inicializar base de datos
init_db(app)

def archivo_permitido(filename):
    """Verifica si el archivo tiene una extensión permitida"""
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/')
def index():
    """Ruta principal - Muestra los últimos 5 avisos"""
    try:
        # Obtener los últimos 5 avisos ordenados por fecha de ingreso descendente
        avisos = AvisoAdopcion.query.order_by(
            AvisoAdopcion.fecha_ingreso.desc()
        ).limit(5).all()
        
        return render_template('index.html', avisos=avisos)
    except Exception as e:
        print(f"Error en index: {str(e)}")
        return render_template('index.html', avisos=[])

@app.route('/agregar', methods=['GET', 'POST'])
def agregar():
    """Ruta para agregar un nuevo aviso de adopción"""
    
    if request.method == 'GET':
        # Obtener regiones para el formulario
        regiones = Region.query.all()
        return render_template('agregar.html', regiones=regiones)
    
    # POST - Procesar formulario
    print("=" * 50)
    print("DATOS DEL FORMULARIO RECIBIDOS:")
    print("=" * 50)
    for key, value in request.form.items():
        print(f"{key}: {value}")
    print("Archivos recibidos:", request.files.getlist('fotos'))
    print("=" * 50)
    
    validador = ValidadorFormulario()
    
    if validador.validar_todo(request.form, request.files):
        print("Validación exitosa, intentando guardar...")
        try:
            # Convertir unidad de edad de español a código
            unidad_edad = 'm' if request.form.get('unidad-edad') == 'meses' else 'a'
            
            print(f"Comuna ID recibido: {request.form.get('comuna')}")
            
            # Crear nuevo aviso
            nuevo_aviso = AvisoAdopcion(
                fecha_ingreso=datetime.now(),
                comuna_id=int(request.form.get('comuna')),
                sector=request.form.get('sector') or None,
                nombre=request.form.get('nombre'),
                email=request.form.get('email'),
                celular=request.form.get('celular') or None,
                tipo=request.form.get('tipo'),
                cantidad=int(request.form.get('cantidad')),
                edad=int(request.form.get('edad')),
                unidad_medida=unidad_edad,
                fecha_entrega=datetime.fromisoformat(request.form.get('fecha-entrega')),
                descripcion=request.form.get('descripcion') or None
            )
            
            db.session.add(nuevo_aviso)
            db.session.flush()  # Para obtener el ID del aviso
            print(f"Aviso creado con ID: {nuevo_aviso.id}")
            
            # Guardar fotos
            fotos = request.files.getlist('fotos')
            fotos_guardadas = 0
            for foto in fotos:
                if foto and foto.filename != '' and archivo_permitido(foto.filename):
                    # Generar nombre único para el archivo
                    timestamp = datetime.now().strftime('%Y%m%d_%H%M%S_%f')
                    filename = secure_filename(foto.filename)
                    nombre_unico = f"{nuevo_aviso.id}_{timestamp}_{filename}"
                    
                    # Guardar archivo
                    ruta_completa = os.path.join(app.config['UPLOAD_FOLDER'], nombre_unico)
                    foto.save(ruta_completa)
                    print(f"Foto guardada en: {ruta_completa}")
                    
                    # IMPORTANTE: Usar forward slashes para la ruta en BD
                    # Flask necesita forward slashes incluso en Windows
                    ruta_bd = f'uploads/adopciones/{nombre_unico}'
                    
                    # Guardar registro en BD
                    nueva_foto = Foto(
                        ruta_archivo=ruta_bd,
                        nombre_archivo=filename,
                        aviso_id=nuevo_aviso.id
                    )
                    db.session.add(nueva_foto)
                    fotos_guardadas += 1
            
            print(f"Total de fotos guardadas: {fotos_guardadas}")
            
            # Guardar contacto adicional si existe
            metodo_contacto = request.form.get('contactar-por')
            if metodo_contacto and metodo_contacto != '':
                # Convertir 'x' minúscula a 'X' mayúscula para la BD
                if metodo_contacto == 'x':
                    metodo_contacto = 'X'
                    
                nuevo_contacto = ContactarPor(
                    nombre=metodo_contacto,
                    identificador=request.form.get('contacto-id'),
                    aviso_id=nuevo_aviso.id
                )
                db.session.add(nuevo_contacto)
                print(f"Contacto adicional guardado: {metodo_contacto}")
            
            # Confirmar transacción
            db.session.commit()
            print("¡Transacción completada exitosamente!")
            
            flash('¡Aviso de adopción agregado exitosamente!', 'success')
            return redirect(url_for('index'))
            
        except Exception as e:
            db.session.rollback()
            print(f"ERROR al guardar aviso: {str(e)}")
            import traceback
            traceback.print_exc()
            
            flash('Ocurrió un error al guardar el aviso. Por favor, intente nuevamente.', 'error')
            regiones = Region.query.all()
            return render_template('agregar.html', 
                                   regiones=regiones, 
                                   errores=validador.obtener_errores(),
                                   form_data=request.form)
    else:
        # Hay errores de validación
        print("Errores de validación encontrados:")
        print(validador.obtener_errores())
        regiones = Region.query.all()
        return render_template('agregar.html', 
                               regiones=regiones, 
                               errores=validador.obtener_errores(),
                               form_data=request.form)

@app.route('/listado')
def listado():
    """Ruta para mostrar el listado de avisos con paginación"""
    # Obtener número de página (por defecto 1)
    pagina = request.args.get('pagina', 1, type=int)
    por_pagina = 5
    
    # Obtener avisos paginados
    paginacion = AvisoAdopcion.query.order_by(
        AvisoAdopcion.fecha_ingreso.desc()
    ).paginate(page=pagina, per_page=por_pagina, error_out=False)
    
    return render_template('listado.html', 
                          avisos=paginacion.items,
                          paginacion=paginacion)

@app.route('/detalle/<int:aviso_id>')
def detalle(aviso_id):
    """Ruta para mostrar el detalle de un aviso específico"""
    aviso = AvisoAdopcion.query.get_or_404(aviso_id)
    return render_template('detalle.html', aviso=aviso)

@app.route('/estadisticas')
def estadisticas():
    """Ruta para mostrar estadísticas (pendiente para tarea 3)"""
    return render_template('estadisticas.html')


# API para estadísticas

@app.route('/api/estadisticas/avisos-por-dia')
def api_avisos_por_dia():
    try:
        from sqlalchemy import func, cast, Date
        
        # Agrupar avisos por fecha (solo día, sin hora)
        resultados = db.session.query(
            cast(AvisoAdopcion.fecha_ingreso, Date).label('fecha'),
            func.count(AvisoAdopcion.id).label('cantidad')
        ).group_by('fecha').order_by('fecha').all()
        
        # Formatear respuesta
        datos = [{
            'fecha': resultado.fecha.strftime('%Y-%m-%d'),
            'cantidad': resultado.cantidad
        } for resultado in resultados]
        
        return jsonify(datos)
    except Exception as e:
        print(f"Error en avisos por día: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/estadisticas/avisos-por-tipo')
def api_avisos_por_tipo():
    try:
        from sqlalchemy import func
        
        # Agrupar avisos por tipo
        resultados = db.session.query(
            AvisoAdopcion.tipo,
            func.count(AvisoAdopcion.id).label('cantidad')
        ).group_by(AvisoAdopcion.tipo).all()
        
        # Formatear respuesta
        datos = [{
            'tipo': resultado.tipo,
            'cantidad': resultado.cantidad
        } for resultado in resultados]
        
        return jsonify(datos)
    except Exception as e:
        print(f"Error en avisos por tipo: {str(e)}")
        return jsonify({'error': str(e)}), 500
    
@app.route('/api/estadisticas/avisos-mensuales')
def api_avisos_mensuales():
    try:
        from sqlalchemy import func, extract
        
        # Agrupar por año-mes y tipo
        resultados = db.session.query(
            extract('year', AvisoAdopcion.fecha_ingreso).label('anio'),
            extract('month', AvisoAdopcion.fecha_ingreso).label('mes'),
            AvisoAdopcion.tipo,
            func.count(AvisoAdopcion.id).label('cantidad')
        ).group_by('anio', 'mes', AvisoAdopcion.tipo).order_by('anio', 'mes').all()
        
        # Formatear respuesta
        datos = [{
            'anio': int(r.anio),
            'mes': int(r.mes),
            'tipo': r.tipo,
            'cantidad': r.cantidad
        } for r in resultados]
        
        return jsonify(datos)
    except Exception as e:
        print(f"Error en avisos mensuales: {str(e)}")
        return jsonify({'error': str(e)}), 500
    

# API para comentarios

@app.route('/api/comentarios/<int:aviso_id>')
def api_obtener_comentarios(aviso_id):
    try:
        from models import Comentario
        
        comentarios = Comentario.query.filter_by(aviso_id=aviso_id).order_by(
            Comentario.fecha.desc()
        ).all()
        
        datos = [{
            'id': c.id,
            'nombre': c.nombre,
            'texto': c.texto,
            'fecha': c.fecha.strftime('%Y-%m-%d %H:%M:%S')
        } for c in comentarios]
        
        return jsonify(datos)
    except Exception as e:
        print(f"Error obteniendo comentarios: {str(e)}")
        return jsonify({'error': str(e)}), 500
    
@app.route('/api/comentarios/agregar', methods=['POST'])
def api_agregar_comentario():
    try:
        from models import Comentario
        import json
        
        # Obtener datos del request
        datos = request.get_json()
        
        # Validaciones comentario
        errores = {}
        
        nombre = datos.get('nombre', '').strip()
        if not nombre or len(nombre) < 3:
            errores['nombre'] = 'El nombre debe tener al menos 3 caracteres'
        elif len(nombre) > 80:
            errores['nombre'] = 'El nombre no puede tener más de 80 caracteres'
        
        texto = datos.get('texto', '').strip()
        if not texto or len(texto) < 5:
            errores['texto'] = 'El comentario debe tener al menos 5 caracteres'
        elif len(texto) > 300:
            errores['texto'] = 'El comentario no puede tener más de 300 caracteres'
        
        aviso_id = datos.get('aviso_id')
        if not aviso_id:
            errores['aviso_id'] = 'ID de aviso es requerido'
        else:
            # Verificar que el aviso existe
            aviso = AvisoAdopcion.query.get(aviso_id)
            if not aviso:
                errores['aviso_id'] = 'El aviso no existe'
        
        if errores:
            return jsonify({'success': False, 'errores': errores}), 400
        
        # Crear nuevo comentario
        nuevo_comentario = Comentario(
            nombre=nombre,
            texto=texto,
            fecha=datetime.now(),
            aviso_id=aviso_id
        )
        
        db.session.add(nuevo_comentario)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'comentario': {
                'id': nuevo_comentario.id,
                'nombre': nuevo_comentario.nombre,
                'texto': nuevo_comentario.texto,
                'fecha': nuevo_comentario.fecha.strftime('%Y-%m-%d %H:%M:%S')
            }
        })
        
    except Exception as e:
        db.session.rollback()
        print(f"Error agregando comentario: {str(e)}")
        return jsonify({'success': False, 'error': str(e)}), 500


# API para obtener comunas por región (AJAX)
@app.route('/api/comunas/<int:region_id>')
def api_comunas(region_id):
    """Endpoint para obtener comunas de una región específica"""
    comunas = Comuna.query.filter_by(region_id=region_id).all()
    return jsonify([{
        'id': c.id,
        'nombre': c.nombre
    } for c in comunas])

# Filtro personalizado para formatear fechas en templates
@app.template_filter('formatear_fecha')
def formatear_fecha(fecha):
    """Formatea una fecha al formato deseado"""
    if isinstance(fecha, datetime):
        return fecha.strftime('%Y-%m-%d %H:%M')
    return fecha

# Filtro para convertir unidad de edad a texto
@app.template_filter('unidad_edad_texto')
def unidad_edad_texto(unidad):
    """Convierte código de unidad de edad a texto"""
    return 'meses' if unidad == 'm' else 'años'

if __name__ == '__main__':
    with app.app_context():
        # Verificar conexión a BD
        try:
            db.engine.connect()
            print("Conexión a base de datos exitosa")
        except Exception as e:
            print(f"Error de conexión a BD: {str(e)}")
    
    app.run(debug=True, port=5000)