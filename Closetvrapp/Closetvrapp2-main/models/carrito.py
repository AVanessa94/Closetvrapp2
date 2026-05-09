from database import db

class Carrito(db.Model):
    __tablename__ = "carrito"

    id = db.Column(db.Integer, primary_key=True)
    usuario_id = db.Column(db.Integer)
    prenda_id = db.Column(db.Integer)
    cantidad = db.Column(db.Integer)
    
    # Aquí se pueden agregar métodos para manejar la lógica de negocio relacionada con el carrito,
    #como validación, cálculo de totales, etc.