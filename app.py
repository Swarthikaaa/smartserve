from flask import Flask
from flask_cors import CORS
from db import configure_database
from routes.food import food_bp

app = Flask(__name__)
CORS(app)
configure_database(app)

app.register_blueprint(food_bp, url_prefix="/api/foods")

if __name__ == "__main__":
    app.run(debug=True)
