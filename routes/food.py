from flask import Blueprint, jsonify
from db import mysql

food_bp = Blueprint("food", __name__)

@food_bp.route("/", methods=["GET"])
def get_foods():
    try:
        cur = mysql.connection.cursor()
        cur.execute("SELECT * FROM foods")
        foods = cur.fetchall()
        cur.close()
        return jsonify(foods)
    except Exception as e:
        return jsonify({"error": str(e)})
