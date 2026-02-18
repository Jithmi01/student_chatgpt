import React from "react";

const StudentTable = ({ students, onEdit, onDelete }) => {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Year</th>
            <th>GPA</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>
              <td>{student.year}</td>
              <td>{student.gpa}</td>
              <td>
                <button onClick={() => onEdit(student)}>Edit</button>
                <button
                  onClick={() => {
                    if (window.confirm("Are you sure?"))
                      onDelete(student._id);
                  }}
                  className="delete-btn"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;
