import React, { useState, useEffect } from 'react'
import Login from './components/Login'
import Dashboard from './components/Dashboard'

export default function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('fake_hack_user')) || null
    } catch {
      return null
    }
  })

  useEffect(() => {
    localStorage.setItem('fake_hack_user', JSON.stringify(user))
  }, [user])

  return (
    <div className="app">
      {user ? (
        <Dashboard onLogout={() => setUser(null)} user={user} />
      ) : (
        <Login onLogin={(u) => setUser(u)} />
      )}
    </div>
  )
}