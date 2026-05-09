from database import db

class Alerta(db.Model):
    __tablename__ = "alertas"

    id_alerta = db.Column(db.Integer, primary_key=True)
    id_usuario = db.Column(db.Integer)
    fecha_alerta = db.Column(db.DateTime)
    mensaje = db.Column(db.String)
    
    # Aquí se pueden agregar métodos para manejar la lógica de negocio relacionada con las alertas,
    #como validación, búsqueda, etc.4