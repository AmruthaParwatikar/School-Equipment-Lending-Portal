import React, { useContext } from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import { AuthProvider, AuthContext } from './context/AuthContext.jsx'
import HomePage from './pages/HomePage.jsx'
import Dashboard from './pages/Dashboard.jsx'
import AdminPage from './pages/AdminPage.jsx'
import LoansPage from './pages/LoansPage.jsx'
import './styles.css'

function ProtectedRoute({ children, roles }) {
  const { user } = useContext(AuthContext)
  if(!user) return <Navigate to="/" replace />
  if(roles && !roles.includes(user.role)) return <div className="container"><h3>Unauthorized</h3></div>
  return children
}

export default function App(){
  
  console.log();
  
  return (
    <AuthProvider>
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/admin">Admin</Link>
        <Link to="/loans">Loans</Link>
      </nav>
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage/>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute roles={['admin','staff']} ><AdminPage/></ProtectedRoute>} />
          <Route path="/loans" element={<ProtectedRoute><LoansPage/></ProtectedRoute>} />
        </Routes>
      </main>
    </AuthProvider>
  )
}
