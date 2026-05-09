from flask import Blueprint, jsonify
from models import Categoria

categoria_bp = Blueprint("categoria", __name__, url_prefix="/categorias")

@categoria_bp.route("/", methods=["GET"])
def listar():
    categorias = Categoria.query.all()

    data = []
    for c in categorias:
        data.append({
            "id": c.id_categoria,
            "nombre": c.nombre_categoria
        })

    return jsonify(data)

# Este código define un blueprint para las rutas relacionadas con las categorías, incluyendo una ruta para
# listar todas las categorías disponibles en la base de datos.