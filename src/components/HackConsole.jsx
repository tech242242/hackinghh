import React, { useEffect, useState, useRef } from 'react'

const demoLines = [
  'Initializing exploit simulation...',
  'Loading payload modules [████████░░] 80%',
  'Bypassing fake firewall...',
  'Injecting green payload...',
  'Opening backdoor (simulated)...',
  'Retrieving system fingerprint...',
  'Fingerprint: 3a:9f:4b:ee:22 (fake)',
  'Enumerating fake hosts...',
  'Done. Presenting fake sensitive data...',
  '>>> user: muhammad saqib',
  '>>> pass: 242242',
  'Simulation complete.'
]

export default function HackConsole() {
  const [lines, setLines] = useState([])
  const idx = useRef(0)

  useEffect(() => {
    const t = setInterval(() => {
      if (idx.current < demoLines.length) {
        setLines((l) => [...l, demoLines[idx.current]])
        idx.current += 1
      } else {
        clearInterval(t)
      }
    }, 850)
    return () => clearInterval(t)
  }, [])

  return (
    <div style={{height:'100%', overflow:'auto'}}>
      <div style={{fontWeight:700, marginBottom:8}}>Console</div>
      <div style={{whiteSpace:'pre-wrap', fontFamily:'Courier New, monospace', lineHeight:1.5}}>
        {lines.map((ln,i)=>(
          <div key={i} style={{padding:'2px 0'}}>{ln}</div>
        ))}
        {idx.current >= demoLines.length ? <div style={{color:'#9aa3a1'}}>-- idle --</div> : <div style={{color:'#9aa3a1'}}>-- streaming --</div>}
      </div>
    </div>
  )
}