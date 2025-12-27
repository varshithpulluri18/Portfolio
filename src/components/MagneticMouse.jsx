import { useEffect, useState } from 'react'

const MagneticMouse = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isMoving, setIsMoving] = useState(false)

  useEffect(() => {
    let timeout
    let rafId

    const handleMouseMove = (e) => {
      // Use requestAnimationFrame for smooth updates
      if (rafId) {
        cancelAnimationFrame(rafId)
      }
      
      rafId = requestAnimationFrame(() => {
        setMousePos({ x: e.clientX, y: e.clientY })
        setIsMoving(true)
        
        clearTimeout(timeout)
        timeout = setTimeout(() => setIsMoving(false), 100)
      })
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      clearTimeout(timeout)
      if (rafId) {
        cancelAnimationFrame(rafId)
      }
    }
  }, [])

  return (
    <>
      {/* Main Cursor - Simplified */}
      <div style={{
        position: 'fixed',
        left: mousePos.x - 6,
        top: mousePos.y - 6,
        width: '12px',
        height: '12px',
        background: 'linear-gradient(45deg, #667eea, #764ba2)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 9999,
        transform: `scale(${isMoving ? 1.2 : 1})`,
        transition: 'transform 0.1s ease-out',
        boxShadow: '0 0 15px rgba(102, 126, 234, 0.6)',
        opacity: 0.9
      }} />

      {/* Single Ring - Optimized */}
      <div style={{
        position: 'fixed',
        left: mousePos.x - 20,
        top: mousePos.y - 20,
        width: '40px',
        height: '40px',
        border: '1px solid rgba(102, 126, 234, 0.4)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 9998,
        transform: `scale(${isMoving ? 1.1 : 0.9})`,
        transition: 'transform 0.15s ease-out',
        opacity: isMoving ? 0.7 : 0.3
      }} />

      {/* Simplified Magnetic Field */}
      <div style={{
        position: 'fixed',
        left: mousePos.x - 60,
        top: mousePos.y - 60,
        width: '120px',
        height: '120px',
        background: `radial-gradient(circle, 
          rgba(102, 126, 234, 0.1) 0%, 
          transparent 70%
        )`,
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: -1,
        transform: `scale(${isMoving ? 1.2 : 1})`,
        transition: 'transform 0.2s ease-out',
        opacity: isMoving ? 0.6 : 0.2
      }} />

      <style>{`
        * {
          cursor: none !important;
        }
        
        a, button, input, textarea, select {
          cursor: none !important;
        }
      `}</style>
    </>
  )
}

export default MagneticMouse