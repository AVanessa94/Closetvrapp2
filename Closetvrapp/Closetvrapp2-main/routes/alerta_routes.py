from flask import Blueprint, jsonify
from models import Alerta

alerta_bp = Blueprint("alerta", __name__, url_prefix="/alertas")

@alerta_bp.route("/<int:user_id>", methods=["GET"])
def ver_alertas(user_id):
    alertas = Alerta.query.filter_by(id_usuario=user_id).all()

    data = []
    for a in alertas:
        data.append({
            "id": a.id_alerta,
            "mensaje": a.mensaje,
            "fecha": str(a.fecha_alerta)
        })

    return jsonify(data)

# Este código define un blueprint para las rutas relacionadas con las alertas, incluyendo una ruta para
# ver las alertas de un usuario específico. La ruta recibe el ID del usuario como parámetro 
# y devuelve una lista de alertas asociadas a ese usuario, con su mensaje y fecha.
