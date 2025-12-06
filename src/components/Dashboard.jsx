import React from 'react'
import AnimatedMatrix from './AnimatedMatrix'
import HackConsole from './HackConsole'
import IPFinder from './IPFinder'

export default function Dashboard({ user, onLogout }) {
  return (
    <div style={{position:'relative', width:'100%', height:'100%'}}>
      {/* Matrix background */}
      <AnimatedMatrix />

      <div style={{position:'absolute', inset:20}}>
        <div style={{display:'flex', gap:12, alignItems:'center', justifyContent:'space-between'}}>
          <div style={{display:'flex', gap:12, alignItems:'center'}}>
            <div style={{fontWeight:700, fontSize:18}}>Hacker UI</div>
            <div className="badge">user: {user.name}</div>
            <div className="badge" style={{background:'rgba(255,59,59,0.06)', borderColor:'rgba(255,59,59,0.12)'}}>ALERT SIM</div>
          </div>

          <div style={{display:'flex', gap:8, alignItems:'center'}}>
            <button className="btn" onClick={onLogout}>Logout</button>
          </div>
        </div>

        <div style={{marginTop:16, display:'grid', gridTemplateColumns:'1fr 420px', gap:12, height:'calc(100% - 64px)'}}>
          <div style={{display:'flex',flexDirection:'column', gap:12}}>
            <div className="console" style={{flex:1}}>
              <HackConsole />
            </div>
            <div className="console" style={{height:140}}>
              <div style={{fontWeight:700, marginBottom:8}}>Systems</div>
              <div style={{display:'flex', gap:8, alignItems:'center', flexWrap:'wrap'}}>
                <div className="badge">SSH</div>
                <div className="badge">Scan</div>
                <div className="badge">Payload</div>
                <div className="badge">Log</div>
              </div>
              <div style={{marginTop:10, color:'#9aa3a1'}}>All systems simulated. No external calls by default.</div>
            </div>
          </div>

          <div style={{display:'flex',flexDirection:'column', gap:12}}>
            <div className="console" style={{height:320}}>
              <IPFinder />
            </div>
            <div className="console" style={{height:calcHeightHeight()}}>
              <div style={{fontWeight:700}}>Quick Actions</div>
              <div style={{marginTop:8}}>
                <button className="btn" onClick={()=>alert('Simulated action: purge logs')}>Purge Logs</button>
                <button className="btn" style={{marginLeft:8}} onClick={()=>alert('Simulated action: trace route')}>Trace</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function calcHeightHeight(){
  // small helper to provide a static cell height
  return '164px'
}