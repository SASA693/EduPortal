import React, { useState, useEffect } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import LoginForm from './components/LoginForm'
import RegisterForm from './components/RegisterForm'
import StudentDashboard from './components/StudentDashboard'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import DashboardPage from './pages/DashboardPage'

export default function App(){
  const [userToken,setUserToken]=useState(null)
  const navigate = useNavigate()

  useEffect(()=>{
    const t = localStorage.getItem('token')
    if(t) setUserToken(t)
  },[])

  return (
    <div className="app">
      <header className="header">
        <div className="logo">EduPortal</div>
        <nav>
          <button className="btn ghost" onClick={()=>navigate('/')}>الرئيسية</button>
          <button className="btn" onClick={()=>navigate('/login')}>تسجيل دخول</button>
          {userToken && <button className="btn" onClick={()=>{ fetch('/api/auth/logout',{method:'POST',credentials:'include'}); localStorage.removeItem('token'); setUserToken(null); navigate('/') }}>خروج</button>}
        </nav>
      </header>

      <main className="hero">
        <div className="hero-card">
          <Routes>
            <Route path="/" element={<Home onNavigate={p=>navigate(p)} />} />
            <Route path="/login" element={<LoginForm onSuccess={token=>{ setUserToken(token); navigate('/dashboard') }} />} />
            <Route path="/register" element={<RegisterForm/>} />
            <Route path="/dashboard" element={<ProtectedRoute><DashboardPage/></ProtectedRoute>} />
            <Route path="/courses" element={<div><h3>قريبا</h3><p>واجهة عرض الكورسات ستظهر هنا</p></div>} />
          </Routes>

        </div>
        <div className="hero-illustration" aria-hidden>
          <div className="pill" />
        </div>
      </main>

      <footer className="footer">© {new Date().getFullYear()} EduPortal</footer>
    </div>
  )
}
