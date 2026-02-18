from flask import Flask
from flask_cors import CORS
from pymongo import MongoClient
from config import Config
from routes.student_routes import student_bp
from dotenv import load_dotenv
import os

load_dotenv()

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    
    # Enable CORS for frontend integration
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    try:
        # Connect to MongoDB Atlas
        client = MongoClient(app.config["MONGO_URI"], serverSelectionTimeoutMS=5000)
        client.server_info()  # Force connection check
        app.db = client.get_default_database()
        print("✅ Connected to MongoDB Atlas")
    except Exception as e:
        print("❌ MongoDB Connection Error:", e)

    # Register Blueprint
    app.register_blueprint(student_bp, url_prefix="/api/students")

    return app


if __name__ == "__main__":
    app = create_app()
    app.run(debug=True)
