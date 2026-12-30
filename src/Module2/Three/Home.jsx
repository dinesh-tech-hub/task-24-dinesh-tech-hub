import { useNavigate } from "react-router-dom";
import React from 'react';

function Home() {
  const navigate = useNavigate();
  return (
    <div>
      <h1>Student List</h1>
      <div onClick={() => navigate("/student/101")}>Student 101</div>
      <div onClick={() => navigate("/student/102")}>Student 102</div>
    </div>
  );
}

export default Home;