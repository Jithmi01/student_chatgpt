from flask import Blueprint, request, jsonify, current_app
from bson.objectid import ObjectId

student_bp = Blueprint('students', __name__)

@student_bp.route('/', methods=['GET'])
def get_students():
    try:
        db = current_app.db
        students = list(db.students.find())
        # Convert ObjectId to string for JSON serialization
        for student in students:
            student['_id'] = str(student['_id'])
        return jsonify({"data": students}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@student_bp.route('/', methods=['POST'])
def create_student():
    try:
        db = current_app.db
        data = request.json
        
        # Validation
        if not data.get('name') or not data.get('email'):
            return jsonify({"error": "Name and email are required"}), 400
        
        result = db.students.insert_one(data)
        return jsonify({"message": "Student created", "_id": str(result.inserted_id)}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@student_bp.route('/<id>', methods=['PUT'])
def update_student(id):
    try:
        db = current_app.db
        data = request.json
        
        result = db.students.update_one(
            {"_id": ObjectId(id)},
            {"$set": data}
        )
        
        if result.matched_count == 0:
            return jsonify({"error": "Student not found"}), 404
        
        return jsonify({"message": "Student updated"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@student_bp.route('/<id>', methods=['DELETE'])
def delete_student(id):
    try:
        db = current_app.db
        result = db.students.delete_one({"_id": ObjectId(id)})
        
        if result.deleted_count == 0:
            return jsonify({"message": "Student not found"}), 404
        
        return jsonify({"message": "Student deleted"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500
