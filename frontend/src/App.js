import React, { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import SearchBar from "./components/SearchBar";
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchStudents = async () => {
    try {
      setError("");
      setLoading(true);
      const res = await getStudents();
      // Backend returns { data: [...] }, so access res.data.data
      setStudents(Array.isArray(res.data.data) ? res.data.data : []);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to fetch students");
      setStudents([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (data) => {
    try {
      setError("");
      setSuccess("");
      if (selectedStudent) {
        await updateStudent(selectedStudent._id, data);
        setSuccess("Student updated successfully");
      } else {
        await createStudent(data);
        setSuccess("Student created successfully");
      }
      setSelectedStudent(null);
      await fetchStudents(); // Refresh the list
      setTimeout(() => setSuccess(""), 3000); // Clear success message after 3 seconds
    } catch (err) {
      setError(err.response?.data?.error || "Operation failed");
    }
  };

  const handleDelete = async (id) => {
    try {
      setError("");
      setSuccess("");
      await deleteStudent(id);
      setSuccess("Student deleted successfully");
      fetchStudents();
    } catch (err) {
      setError(err.response?.data?.message || "Delete failed");
    }
  };

  const filteredStudents = Array.isArray(students) ? students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  return (
    <div className="container">
      <h1>Student Management System</h1>

      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
      {loading && <p>Loading...</p>}

      <StudentForm
        onSubmit={handleSubmit}
        selectedStudent={selectedStudent}
        clearSelection={() => setSelectedStudent(null)}
      />

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <StudentTable
        students={filteredStudents}
        onEdit={setSelectedStudent}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
