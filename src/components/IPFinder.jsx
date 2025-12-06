import React, { useState } from 'react'

export default function IPFinder() {
  const [ip, setIp] = useState(null)
  const [status, setStatus] = useState('idle')

  function generateFakeIP() {
    setStatus('working')
    setIp(null)
    setTimeout(() => {
      // generate IPv4 appearance
      const fake = `${rand(10,235)}.${rand(0,255)}.${rand(0,255)}.${rand(1,254)}`
      setIp(fake)
      setStatus('done')
    }, 900 + Math.random() * 800)
  }

  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div style={{fontWeight:700}}>IP Finder (simulated)</div>
        <div className="hint">No real lookups — front-end only</div>
      </div>

      <div style={{marginTop:12, display:'flex', flexDirection:'column', gap:8}}>
        <div className="iprow">
          <button className="btn" onClick={generateFakeIP}>Find Target IP (sim)</button>
          <button className="btn" onClick={()=>{
            // quick preset
            setIp('192.168.0.101'); setStatus('done')
          }}>Preset Local</button>
        </div>

        <div style={{marginTop:8}}>
          <div style={{color:'#9aa3a1'}}>Status: <span className="badge">{status}</span></div>
          <div style={{marginTop:10, fontSize:18, fontWeight:700, color: ip ? 'var(--green)' : 'var(--muted)' }}>
            {ip ?? '-- no ip yet --'}
          </div>
        </div>
      </div>
    </div>
  )
}

function rand(min,max){ return Math.floor(Math.random()*(max-min+1))+min }