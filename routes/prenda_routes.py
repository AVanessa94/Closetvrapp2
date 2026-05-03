from flask import Blueprint, jsonify
from models import Prenda

prenda_bp = Blueprint("prenda", __name__, url_prefix="/prendas")

@prenda_bp.route("/", methods=["GET"])
def obtener_prendas():
    prendas = Prenda.query.all()

    data = []
    for p in prendas:
        data.append({
            "id": p.id_prenda,
            "nombre": p.nombre_prenda,
            "descripcion": p.descripcion,
            "imagen": p.imagen
        })

    return jsonify({
        "status": "ok",
        "prendas": data
    })

# Este código define un blueprint para las rutas relacionadas con las prendas, incluyendo una ruta para
# obtener la lista de prendas disponibles en la base de datos.