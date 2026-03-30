import React, { useEffect, useState } from 'react';
import axios from 'axios';
// Nhập các thành phần cần thiết để điều hướng
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// 1. Tạo một Component riêng cho trang About
const AboutPage = () => {
  const [student, setStudent] = useState({});

  useEffect(() => {
    // Gọi API từ Backend (Port 5000)
    axios.get('http://localhost:5000/about')
      .then(res => setStudent(res.data))
      .catch(err => console.error("Lỗi kết nối Backend: ", err));
  }, []);

  return (
    <div style={{ textAlign: 'center', padding: '50px', fontFamily: 'Arial' }}>
      <h1 style={{ color: '#2ecc71' }}>DỰ ÁN DEVOPS MINI</h1>
      <div style={{ 
        border: '2px solid #34495e', 
        display: 'inline-block', 
        padding: '30px', 
        borderRadius: '15px',
        backgroundColor: '#f9f9f9'
      }}>
        <h2>Thông tin sinh viên (Trang /about)</h2>
        <p><b>Họ và tên:</b> {student.fullname || "Le Tuan Anh"}</p>
        <p><b>MSSV:</b> {student.student_id || "Đang tải..."}</p>
        <p><b>Lớp:</b> {student.class_name || "Đang tải..."}</p>
        <hr/>
        <button onClick={() => alert('Chào thầy/cô, em là Le Tuan Anh!')} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '5px' }}>
          Nhấn để tương tác
        </button>
      </div>
    </div>
  );
};

// 2. Component chính quản lý các đường dẫn
function App() {
  return (
    <Router>
      <Routes>
        {/* Cấu hình: Khi vào /about sẽ hiện AboutPage */}
        <Route path="/about" element={<AboutPage />} />
        
        {/* Tự động chuyển hướng từ trang chủ "/" sang "/about" */}
        <Route path="/" element={<Navigate to="/about" />} />
      </Routes>
    </Router>
  );
}

export default App;