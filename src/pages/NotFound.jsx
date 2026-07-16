import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="text-center py-5">
      <h1 className="display-1 fw-bold text-danger">404</h1>
      <h2 className="mb-4">ขออภัย ไม่พบหน้านี้</h2>
      <Link to="/" className="btn btn-primary">กลับสู่หน้าหลัก</Link>
    </div>
  );
}

export default NotFound;