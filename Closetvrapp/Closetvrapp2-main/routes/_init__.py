from .auth_routes import auth_bp
from .usuario_routes import usuario_bp
from .prenda_routes import prenda_bp
from .carrito_routes import carrito_bp
from .favorito_routes import favorito_bp
from .categoria_routes import categoria_bp
from .alerta_routes import alerta_bp

def register_routes(app):
    app.register_blueprint(auth_bp)
    app.register_blueprint(usuario_bp)
    app.register_blueprint(prenda_bp)
    app.register_blueprint(carrito_bp)
    app.register_blueprint(favorito_bp)
    app.register_blueprint(categoria_bp)
    app.register_blueprint(alerta_bp)

# Esta función se encarga de registrar todas las rutas en la aplicación Flask, para que estén disponibles en el resto de la aplicación.    