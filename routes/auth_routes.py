from flask import Blueprint, request, jsonify
from models import Usuario
from database import db

auth_bp = Blueprint("auth", __name__, url_prefix="/auth")


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()

    user = Usuario.query.filter_by(
        email=data["email"],
        password=data["password"]
    ).first()

    if user:
        return jsonify({
            "status": "ok",
            "user": {
                "id": user.id_usuario,
                "nombre": user.nombre,
                "email": user.email
            }
        })

    return jsonify({
        "status": "error",
        "message": "Credenciales incorrectas"
    })


@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json()

    nuevo = Usuario(
        nombre=data["nombre"],
        email=data["email"],
        password=data["password"]
    )

    db.session.add(nuevo)
    db.session.commit()

    return jsonify({
        "status": "ok",
        "message": "Usuario creado"
    })

# Este código define las rutas de autenticación para la aplicación Flask, incluyendo 
# el login y el registro de usuarios.