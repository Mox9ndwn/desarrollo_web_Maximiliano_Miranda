from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

def init_db(app):
    """Inicializa la base de datos con la aplicación Flask"""
    
    # Configuración de la base de datos
    # IMPORTANTE: Ajusta estas credenciales según tu configuración
    app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://root:pass@localhost:3306/tarea2'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['SQLALCHEMY_ECHO'] = True  # Para debug, muestra las queries SQL
    
    # Inicializar SQLAlchemy con la app
    db.init_app(app)
    
    return db