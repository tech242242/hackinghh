import React, { useEffect, useRef } from 'react'

export default function AnimatedMatrix() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w = canvas.width = window.innerWidth
    let h = canvas.height = window.innerHeight
    const cols = Math.floor(w / 14) + 1
    const ypos = Array(cols).fill(0)

    function matrixLoop() {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.06)'
      ctx.fillRect(0, 0, w, h)

      ctx.fillStyle = '#003300'
      ctx.font = '12px monospace'

      ypos.forEach((y, ind) => {
        const text = String.fromCharCode(33 + Math.random() * 94)
        const x = ind * 14
        ctx.fillStyle = ind % 10 === 0 ? '#39ff14' : '#2be22b'
        ctx.fillText(text, x, y)
        ypos[ind] = y > 100 + Math.random() * 10000 ? 0 : y + 12
      })
    }

    let raf = null
    function frame() {
      matrixLoop()
      raf = requestAnimationFrame(frame)
    }
    frame()

    function onResize() {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <canvas ref={ref} style={{position:'absolute', inset:0, zIndex:0, opacity:0.4}} aria-hidden></canvas>
  )
}