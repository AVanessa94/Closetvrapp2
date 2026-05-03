from database import db

class Favorito(db.Model):
    __tablename__ = "favoritos"

    id_favorito = db.Column(db.Integer, primary_key=True)
    id_usuario = db.Column(db.Integer)
    id_prenda = db.Column(db.Integer)
    fecha_agregado = db.Column(db.DateTime)
    
    # Aquí se pueden agregar métodos para manejar la lógica de negocio relacionada con los favoritos,
    #como validación, búsqueda, etc.