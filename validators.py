import re
from datetime import datetime, timedelta

class ValidadorFormulario:
    """Clase para validar los datos del formulario de adopción"""
    
    def __init__(self):
        self.errores = {}
    
    def validar_todo(self, form_data, archivos):
        """Valida todos los campos del formulario"""
        
        # Validación región y comuna
        self.validar_region(form_data.get('region'))
        self.validar_comuna(form_data.get('comuna'))
        
        # Validación sector (op)
        self.validar_sector(form_data.get('sector'))
        
        # Validación contacto
        self.validar_nombre(form_data.get('nombre'))
        self.validar_email(form_data.get('email'))
        self.validar_celular(form_data.get('celular'))
        
        # Validación contacto adicional
        self.validar_contacto_adicional(
            form_data.get('contactar-por'),
            form_data.get('contacto-id')
        )
        
        # Validación mascota
        self.validar_tipo(form_data.get('tipo'))
        self.validar_cantidad(form_data.get('cantidad'))
        self.validar_edad(form_data.get('edad'))
        self.validar_unidad_edad(form_data.get('unidad-edad'))
        self.validar_fecha_entrega(form_data.get('fecha-entrega'))
        
        # Validación descripción (op)
        self.validar_descripcion(form_data.get('descripcion'))
        
        # Validación fotos
        self.validar_fotos(archivos)
        
        return len(self.errores) == 0
    
    def validar_region(self, region):
        """Valida que se haya seleccionado una región"""
        if not region or region == '':
            self.errores['region'] = 'Debe seleccionar una región'
    
    def validar_comuna(self, comuna):
        """Valida que se haya seleccionado una comuna"""
        if not comuna or comuna == '':
            self.errores['comuna'] = 'Debe seleccionar una comuna'
    
    def validar_sector(self, sector):
        """Valida el sector (opcional, máximo 100 caracteres)"""
        if sector and len(sector) > 100:
            self.errores['sector'] = 'El sector no puede tener más de 100 caracteres'
    
    def validar_nombre(self, nombre):
        """Valida el nombre (obligatorio, entre 3 y 200 caracteres)"""
        if not nombre or nombre.strip() == '':
            self.errores['nombre'] = 'El nombre es obligatorio'
        elif len(nombre.strip()) < 3:
            self.errores['nombre'] = 'El nombre debe tener al menos 3 caracteres'
        elif len(nombre) > 200:
            self.errores['nombre'] = 'El nombre no puede tener más de 200 caracteres'
    
    def validar_email(self, email):
        """Valida el formato del email"""
        if not email or email.strip() == '':
            self.errores['email'] = 'El email es obligatorio'
        else:
            # Validación formato de email
            patron_email = r'^[^\s@]+@[^\s@]+\.[^\s@]+$'
            if not re.match(patron_email, email):
                self.errores['email'] = 'El formato del email no es válido'
            elif len(email) > 100:
                self.errores['email'] = 'El email no puede tener más de 100 caracteres'
    
    def validar_celular(self, celular):
        """Valida el formato del celular (opcional, formato +569.XXXXXXXX)"""
        if celular and celular.strip() != '':
            patron_celular = r'^\+569\.\d{8}$'
            if not re.match(patron_celular, celular):
                self.errores['celular'] = 'El formato debe ser +569.XXXXXXXX'
    
    def validar_contacto_adicional(self, metodo, identificador):
        """Valida el método de contacto adicional"""
        if metodo and metodo != '':
            if not identificador or len(identificador.strip()) < 4:
                self.errores['contacto'] = 'Debe ingresar un identificador válido (mínimo 4 caracteres)'
            elif len(identificador) > 50:
                self.errores['contacto'] = 'El identificador no puede tener más de 50 caracteres'
    
    def validar_tipo(self, tipo):
        """Valida el tipo de mascota"""
        if not tipo or tipo not in ['gato', 'perro']:
            self.errores['tipo'] = 'Debe seleccionar el tipo de mascota'
    
    def validar_cantidad(self, cantidad):
        """Valida la cantidad de mascotas"""
        if not cantidad:
            self.errores['cantidad'] = 'La cantidad es obligatoria'
        else:
            try:
                cant = int(cantidad)
                if cant < 1:
                    self.errores['cantidad'] = 'La cantidad debe ser mayor a 0'
            except (ValueError, TypeError):
                self.errores['cantidad'] = 'La cantidad debe ser un número válido'
    
    def validar_edad(self, edad):
        """Valida la edad de la mascota"""
        if not edad:
            self.errores['edad'] = 'La edad es obligatoria'
        else:
            try:
                edad_num = int(edad)
                if edad_num < 1:
                    self.errores['edad'] = 'La edad debe ser mayor a 0'
            except (ValueError, TypeError):
                self.errores['edad'] = 'La edad debe ser un número válido'
    
    def validar_unidad_edad(self, unidad):
        """Valida la unidad de medida de edad"""
        if not unidad or unidad not in ['meses', 'años']:
            self.errores['unidad-edad'] = 'Debe seleccionar la unidad de edad'
    
    def validar_fecha_entrega(self, fecha_str):
        """Valida la fecha de entrega"""
        if not fecha_str:
            self.errores['fecha-entrega'] = 'La fecha de entrega es obligatoria'
        else:
            try:
                # Convertir string a datetime
                fecha_entrega = datetime.fromisoformat(fecha_str)
                
                # La fecha debe ser al menos 3 horas después de ahora
                fecha_minima = datetime.now() + timedelta(hours=3)
                
                if fecha_entrega < fecha_minima:
                    self.errores['fecha-entrega'] = 'La fecha debe ser al menos 3 horas después de ahora'
            except (ValueError, TypeError):
                self.errores['fecha-entrega'] = 'El formato de fecha no es válido'
    
    def validar_descripcion(self, descripcion):
        """Valida la descripción (opcional)"""
        if descripcion and len(descripcion) > 500:
            self.errores['descripcion'] = 'La descripción no puede tener más de 500 caracteres'
    
    def validar_fotos(self, archivos):
        """Valida los archivos de fotos"""
        fotos = archivos.getlist('fotos')
        
        # Filtrar fotos vacías
        fotos_validas = [f for f in fotos if f.filename != '']
        
        if len(fotos_validas) == 0:
            self.errores['fotos'] = 'Debe agregar al menos una foto'
        elif len(fotos_validas) > 5:
            self.errores['fotos'] = 'No puede agregar más de 5 fotos'
        else:
            # Validación extensiones permitidas
            extensiones_permitidas = {'.jpg', '.jpeg', '.png', '.gif', '.webp'}
            for foto in fotos_validas:
                extension = '.' + foto.filename.rsplit('.', 1)[1].lower() if '.' in foto.filename else ''
                if extension not in extensiones_permitidas:
                    self.errores['fotos'] = f'El archivo {foto.filename} no tiene una extensión permitida'
                    break
    
    def obtener_errores(self):
        """Retorna el diccionario de errores"""
        return self.errores