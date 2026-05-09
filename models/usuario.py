from database import db

class Usuario(db.Model):
    __tablename__ = "usuarios"

    id_usuario = db.Column(db.Integer, primary_key=True)
    nombre = db.Column(db.String)
    email = db.Column(db.String)
    password = db.Column(db.String)
    google_id = db.Column(db.Text)
    fecha_registro = db.Column(db.DateTime)
    fecha_modificacion = db.Column(db.DateTime)
    
    # Aquí se pueden agregar métodos para manejar la lógica de negocio relacionada con los usuarios, 
    #como autenticación, validación, etc.