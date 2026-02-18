import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const axiosInstance = axios.create({
  baseURL: API_URL,
  maxRedirects: 5,
});

const studentService = {
  getStudents: () => axiosInstance.get("/students/"),
  createStudent: (data) => axiosInstance.post("/students/", data),
  updateStudent: (id, data) => axiosInstance.put(`/students/${id}/`, data),
  deleteStudent: (id) => axiosInstance.delete(`/students/${id}/`),
};

export const { getStudents, createStudent, updateStudent, deleteStudent } = studentService;
