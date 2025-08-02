import React from 'react';

const StudentItem = ({ student, onDelete, onEdit }) => {
  return (
    <div className="card">
      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Class:</strong> {student.class}</p>
      <p><strong>Age:</strong> {student.age}</p>
      <div className="btn-group">
        <button style={{ background: '#4CAF50' }} onClick={() => onEdit(student)}>Edit</button>
        <button style={{ background: '#f44336' }} onClick={() => onDelete(student.id)}>Delete</button>
      </div>
    </div>
  );
};

export default StudentItem;
