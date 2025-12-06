import React, { useState } from 'react'

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    // Frontend-only, fake auth
    const allowedUser = 'muhammad saqib'
    const allowedPass = '242242'

    if (username.trim().toLowerCase() === allowedUser && password === allowedPass) {
      onLogin({ name: allowedUser })
    } else {
      setError('Invalid credentials — this is a front-end demo only.')
      setPassword('')
    }
  }

  return (
    <div className="card" role="main" aria-label="Fake hacking UI">
      <div className="left">
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <div style={{width:44,height:44,background:'#071208',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700}}>HAX</div>
          <div>
            <div style={{fontSize:18,fontWeight:700}}>Hacker UI</div>
            <div className="hint">Aesthetic, front-end only fake hacking dashboard.</div>
          </div>
        </div>

        <div style={{marginTop:20}}>
          <div className="hint">Demo login (frontend-only)</div>
          <div style={{marginTop:8}}>
            <div className="hint">Username: <span className="badge">muhammad saqib</span></div>
            <div className="hint">Password: <span className="badge">242242</span></div>
          </div>
        </div>

        <form className="form" onSubmit={handleSubmit} aria-label="login form">
          <input className="input" placeholder="username" value={username} onChange={(e)=>setUsername(e.target.value)} />
          <input className="input" placeholder="password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
          <button className="btn" type="submit">Enter</button>
        </form>

        <div style={{marginTop:'auto', fontSize:12, color:'#7a7d72'}}>
          <div>Note: purely client-side. No real exploits.</div>
        </div>
      </div>

      <div className="right" style={{padding:'26px 20px'}}>
        <div className="topbar">
          <div className="dot" />
          <div className="hint">Connected: <span className="badge">localhost</span></div>
        </div>

        <div className="console" aria-hidden>
          <p style={{marginTop:0}}>Welcome to the Hacker UI. Use the credentials on the left to continue.</p>
          <p style={{color:'#9aa3a1'}}>This page only simulates hacking visuals for learning / demo purposes.</p>
        </div>

        <div className="footer">
          <div className="hint">Theme: green matrix</div>
          <div className="hint">Animations: Canvas + CSS</div>
        </div>
      </div>
    </div>
  )
}