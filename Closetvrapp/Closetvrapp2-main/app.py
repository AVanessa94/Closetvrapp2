from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)
from config import Config
from database import db

import re  # validación email

# seguridad passwords
from werkzeug.security import generate_password_hash, check_password_hash

# JWT auth
from flask_jwt_extended import (
    JWTManager,
    create_access_token,
    jwt_required,
    get_jwt_identity
)

app = Flask(__name__)
app.config.from_object(Config)

# clave JWT
app.config["JWT_SECRET_KEY"] = "super-secret-key"

db.init_app(app)
jwt = JWTManager(app)


# Inicio 
@app.route("/")
def home():
    return {"mensaje": "API funcionando"}


# Registro (VALIDADO + HASH)
@app.route("/register", methods=["POST"])
def register():
    try:
        data = request.get_json()

        # validar campos
        if not data.get("nombre") or not data.get("email") or not data.get("password"):
            return jsonify({
                "status": "error",
                "message": "Todos los campos son obligatorios"
            })

        # validar email real
        if not re.match(r"[^@]+@[^@]+\.[^@]+", data["email"]):
            return jsonify({
                "status": "error",
                "message": "Email inválido"
            })

        # evitar duplicados
        existing = db.session.execute(db.text("""
            SELECT id_usuario FROM usuarios WHERE email = :email
        """), {"email": data["email"]}).fetchone()

        if existing:
            return jsonify({
                "status": "error",
                "message": "El email ya está registrado"
            })

        # hash password
        password_hash = generate_password_hash(data["password"])

        db.session.execute(db.text("""
            INSERT INTO usuarios (nombre, email, password, fecha_registro)
            VALUES (:nombre, :email, :password, NOW())
        """), {
            "nombre": data["nombre"],
            "email": data["email"],
            "password": password_hash
        })

        db.session.commit()

        return jsonify({
            "status": "ok",
            "message": "Usuario creado"
        })

    except Exception as e:
        return jsonify({"status": "error", "message": str(e)})


# Login (VALIDADO + HASH)
@app.route("/login", methods=["POST"])
def login():
    try:
        data = request.get_json()

        result = db.session.execute(db.text("""
            SELECT id_usuario, nombre, email, password
            FROM usuarios
            WHERE email = :email
        """), {"email": data["email"]}).fetchone()

        if result and check_password_hash(result[3], data["password"]):

            token = create_access_token(identity=result[0])

            return jsonify({
                "status": "ok",
                "token": token,
                "user": {
                    "id": result[0],
                    "nombre": result[1],
                    "email": result[2]
                }
            })

        return jsonify({
            "status": "error",
            "message": "Credenciales incorrectas"
        })

    except Exception as e:
        return jsonify({"status": "error", "message": str(e)})


# Prendas disponibles (GET)
@app.route("/prendas", methods=["GET"])
def obtener_prendas():
    try:
        result = db.session.execute(db.text("""
            SELECT id_prenda, nombre_prenda, descripcion, imagen
            FROM prendas
        """)).fetchall()

        prendas = []
        for row in result:
            prendas.append({
                "id": row[0],
                "nombre": row[1],
                "descripcion": row[2],
                "imagen": row[3]
            })

        return jsonify({"status": "ok", "prendas": prendas})

    except Exception as e:
        return jsonify({"status": "error", "message": str(e)})


# Agregar al carrito (PROTEGIDO)
@app.route("/carrito/agregar", methods=["POST"])
@jwt_required()
def agregar_carrito():
    try:
        user_id = get_jwt_identity()
        data = request.get_json()

        db.session.execute(db.text("""
            INSERT INTO carrito (usuario_id, prenda_id, cantidad)
            VALUES (:usuario_id, :prenda_id, :cantidad)
        """), {
            "usuario_id": user_id,
            "prenda_id": data["prenda_id"],
            "cantidad": data.get("cantidad", 1)
        })

        db.session.commit()

        return jsonify({"status": "ok", "message": "Producto agregado"})

    except Exception as e:
        return jsonify({"status": "error", "message": str(e)})


# Ver carrito (PROTEGIDO)
@app.route("/carrito", methods=["GET"])
@jwt_required()
def ver_carrito():
    try:
        user_id = get_jwt_identity()

        result = db.session.execute(db.text("""
            SELECT c.id, p.nombre_prenda, p.imagen, c.cantidad
            FROM carrito c
            JOIN prendas p ON c.prenda_id = p.id_prenda
            WHERE c.usuario_id = :usuario_id
        """), {"usuario_id": user_id}).fetchall()

        carrito = []
        for row in result:
            carrito.append({
                "id": row[0],
                "nombre": row[1],
                "imagen": row[2],
                "cantidad": row[3]
            })

        return jsonify({"status": "ok", "carrito": carrito})

    except Exception as e:
        return jsonify({"status": "error", "message": str(e)})


# Esto corre el cogifo, inicia el servidor y conecta con el frontend.
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
    
    #Aqui es donde se inicia la aplicación, se conecta al main.py 
    #para iniciar el servidor y conectar con el frontend