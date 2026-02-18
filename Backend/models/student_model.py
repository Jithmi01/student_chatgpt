from flask import current_app
from bson import ObjectId
from datetime import datetime

class StudentModel:
    collection_name = "students"

    @staticmethod
    def serialize(student):
        """
        Convert MongoDB document to JSON serializable dict
        """
        student["_id"] = str(student["_id"])
        return student

    @staticmethod
    def create_student(data):
        try:
            data["created_at"] = datetime.utcnow()

            result = current_app.db[StudentModel.collection_name].insert_one(data)
            student = current_app.db[StudentModel.collection_name].find_one({"_id": result.inserted_id})

            return StudentModel.serialize(student)
        except Exception as e:
            raise e

    @staticmethod
    def get_all_students():
        try:
            students = current_app.db[StudentModel.collection_name].find()
            return [StudentModel.serialize(student) for student in students]
        except Exception as e:
            raise e

    @staticmethod
    def get_student_by_id(student_id):
        try:
            if not ObjectId.is_valid(student_id):
                return None

            student = current_app.db[StudentModel.collection_name].find_one(
                {"_id": ObjectId(student_id)}
            )
            return StudentModel.serialize(student) if student else None
        except Exception as e:
            raise e

    @staticmethod
    def update_student(student_id, data):
        try:
            if not ObjectId.is_valid(student_id):
                return None

            current_app.db[StudentModel.collection_name].update_one(
                {"_id": ObjectId(student_id)},
                {"$set": data}
            )

            updated_student = current_app.db[StudentModel.collection_name].find_one(
                {"_id": ObjectId(student_id)}
            )

            return StudentModel.serialize(updated_student) if updated_student else None
        except Exception as e:
            raise e

    @staticmethod
    def delete_student(student_id):
        try:
            if not ObjectId.is_valid(student_id):
                return None

            result = current_app.db[StudentModel.collection_name].delete_one(
                {"_id": ObjectId(student_id)}
            )

            return result.deleted_count > 0
        except Exception as e:
            raise e
