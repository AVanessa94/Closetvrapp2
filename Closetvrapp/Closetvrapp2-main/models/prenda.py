from database import db

class Prenda(db.Model):
    __tablename__ = "prendas"

    id_prenda = db.Column(db.Integer, primary_key=True)
    nombre_prenda = db.Column(db.String)
    descripcion = db.Column(db.Text)
    imagen = db.Column(db.String)
    id_categoria = db.Column(db.Integer)
    
    # Aquí se pueden agregar métodos para manejar la lógica de negocio relacionada con las prendas,
    #como validación, búsqueda, etc.