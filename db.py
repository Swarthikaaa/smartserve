from flask_mysqldb import MySQL

mysql = MySQL()

def configure_database(app):
    app.config["MYSQL_HOST"] = "localhost"
    app.config["MYSQL_USER"] = "root"
    app.config["MYSQL_PASSWORD"] = "swarthika1433" 
    app.config["MYSQL_DB"] = "silfra_smartserve"
    app.config["MYSQL_CURSORCLASS"] = "DictCursor"
    mysql.init_app(app)
