from flask import Blueprint, jsonify
from models import Usuario

usuario_bp = Blueprint("usuario", __name__, url_prefix="/usuarios")

@usuario_bp.route("/", methods=["GET"])
def listar_usuarios():
    usuarios = Usuario.query.all()

    data = []
    for u in usuarios:
        data.append({
            "id": u.id_usuario,
            "nombre": u.nombre,
            "email": u.email
        })

    return jsonify(data)

# Este código define un blueprint para las rutas relacionadas con los usuarios, incluyendo una ruta para 
# listar todos los usuarios registrados en la base de datos. 
