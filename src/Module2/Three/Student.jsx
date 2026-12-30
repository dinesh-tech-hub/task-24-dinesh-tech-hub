import React from "react";
import { useParams } from "react-router-dom";

function Student() {
  const { id } = useParams();
  const students = [
    { id: "101", name: "Ram"},
    { id: "102", name: "Lakshman"}
  ];
  const student = students.find((s) => s.id === id);
  return (
    <div>
      <h1>Student Details</h1>
      {student ? (
        <>
          <p>ID: {student.id}</p>
          <p>Name: {student.name}</p>
        </>
      ) : (
        <p>Student Not Found</p>
      )}
    </div>
  );
}

export default Student;