from database import db

class Categoria(db.Model):
    __tablename__ = "categorias"

    id_categoria = db.Column(db.Integer, primary_key=True)
    nombre_categoria = db.Column(db.String)
    
    # Aquí se pueden agregar métodos para manejar la lógica de negocio relacionada con las categorías,
    #como validación, búsqueda, etc.