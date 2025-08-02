import React, { useState } from 'react';
import StudentForm from './Components/StudentForm';
import StudentList from './Components/StudentList';
import './index.css';

const App = () => {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }]);
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  const updateStudent = (updatedStudent) => {
    setStudents(students.map((s) => (s.id === updatedStudent.id ? updatedStudent : s)));
    setEditingStudent(null);
  };

  const startEdit = (student) => {
    setEditingStudent(student);
  };

  return (
    <div className="container">
      <h1>Student Management App</h1>
      <StudentForm
        addStudent={addStudent}
        editingStudent={editingStudent}
        updateStudent={updateStudent}
      />
      <StudentList students={students} onDelete={deleteStudent} onEdit={startEdit} />
    </div>
  );
};

export default App;
