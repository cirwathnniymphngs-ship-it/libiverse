import React, { useState } from 'react'

const Counter = () => {
  const [count, setCount] = useState(0)

  return (
    <div className="mt-2">
      <div className="fs-5 fw-bold mb-2">ตัวนับ: {count}</div>
      <button className="btn btn-primary me-2 px-3" onClick={() => setCount(count + 1)}>
        เพิ่ม
      </button>
      <button className="btn btn-secondary px-3" onClick={() => setCount(count > 0 ? count - 1 : 0)}>
        ลด
      </button>
    </div>
  )
}

export default Counter