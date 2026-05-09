from flask import Blueprint, request, jsonify
from models import Favorito
from database import db

favorito_bp = Blueprint("favorito", __name__, url_prefix="/favoritos")

@favorito_bp.route("/<int:user_id>", methods=["GET"])
def ver_favoritos(user_id):
    favs = Favorito.query.filter_by(id_usuario=user_id).all()

    data = []
    for f in favs:
        data.append({
            "id_prenda": f.id_prenda
        })

    return jsonify(data)


@favorito_bp.route("/agregar", methods=["POST"])
def agregar():
    data = request.get_json()

    fav = Favorito(
        id_usuario=data["usuario_id"],
        id_prenda=data["prenda_id"]
    )

    db.session.add(fav)
    db.session.commit()

    return jsonify({"status": "ok"})

# Este código define un blueprint para las rutas relacionadas con los favoritos, incluyendo una ruta para
# ver los favoritos de un usuario específico y otra ruta para agregar 
# una prenda a los favoritos de un usuario.

