import React from 'react'
import { Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import Books from './pages/Books'
import NotFound from './pages/NotFound'
import Clock from './components/Clock'
import Counter from './components/Counter'

function App() {
  return (
    <div className="container mt-4 ps-4">
      <div className="mb-4">
        <NavLink 
          to="/" 
          className={({ isActive }) => `btn me-2 px-3 ${isActive ? 'btn-primary' : 'btn-secondary'}`}
        >
          Home
        </NavLink>
        <NavLink 
          to="/books" 
          className={({ isActive }) => `btn px-3 ${isActive ? 'btn-primary' : 'btn-secondary'}`}
        >
          Books
        </NavLink>
      </div>  
      <div className="mb-4">
        <Clock />
        <Counter />
      </div>
      <div className="mt-2">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Books />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

    </div>
  )
}

export default App