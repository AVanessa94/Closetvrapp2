from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

# Este archivo se encarga de configurar la conexión a la base de datos y de inicializar SQLAlchemy
# Se importa en app.py para usar la variable db y ejecutar consultas SQL