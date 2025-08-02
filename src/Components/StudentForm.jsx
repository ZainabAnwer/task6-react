import React, { useEffect, useState } from 'react';

const StudentForm = ({ addStudent, editingStudent, updateStudent }) => {
  const [student, setStudent] = useState({ name: '', class: '', age: '' });

  useEffect(() => {
    if (editingStudent) {
      setStudent(editingStudent);
    } else {
      setStudent({ name: '', class: '', age: '' });
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!student.name || !student.class || !student.age) return alert("All fields are required!");
    editingStudent ? updateStudent(student) : addStudent(student);
    setStudent({ name: '', class: '', age: '' });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" value={student.name} onChange={handleChange} />
      <input name="class" placeholder="Class" value={student.class} onChange={handleChange} />
      <input name="age" placeholder="Age" value={student.age} onChange={handleChange} />
      <button className="btn" type="submit">
        {editingStudent ? 'Update' : 'Add'} Student
      </button>
    </form>
  );
};

export default StudentForm;
