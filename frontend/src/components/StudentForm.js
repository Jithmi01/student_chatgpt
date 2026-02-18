import React, { useState, useEffect } from "react";

const StudentForm = ({ onSubmit, selectedStudent, clearSelection }) => {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: "",
    year: "",
    gpa: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (selectedStudent) {
      setStudent(selectedStudent);
    }
  }, [selectedStudent]);

  const validate = () => {
    let newErrors = {};
    if (!student.name) newErrors.name = "Name is required";
    if (!student.email) newErrors.email = "Email is required";
    if (!student.course) newErrors.course = "Course is required";
    if (student.year && isNaN(student.year))
      newErrors.year = "Year must be a number";
    if (student.gpa && isNaN(student.gpa))
      newErrors.gpa = "GPA must be a number";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit(student);
    setStudent({ name: "", email: "", course: "", year: "", gpa: "" });
    clearSelection();
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2>{selectedStudent ? "Update Student" : "Add Student"}</h2>

      {["name", "email", "course", "year", "gpa"].map((field) => (
        <div key={field}>
          <input
            type="text"
            name={field}
            placeholder={field.toUpperCase()}
            value={student[field] || ""}
            onChange={handleChange}
          />
          {errors[field] && <p className="error">{errors[field]}</p>}
        </div>
      ))}

      <button type="submit">
        {selectedStudent ? "Update" : "Add"}
      </button>

      {selectedStudent && (
        <button type="button" onClick={clearSelection} className="cancel-btn">
          Cancel
        </button>
      )}
    </form>
  );
};

export default StudentForm;
