import { useState, useRef } from 'react'

const HolographicCard = ({ children, className = '', style = {} }) => {
  const [transform, setTransform] = useState('')
  const [glowPosition, setGlowPosition] = useState({ x: 50, y: 50 })
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return

    const card = cardRef.current
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    
    const rotateX = (y - centerY) / 10
    const rotateY = (centerX - x) / 10
    
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`)
    setGlowPosition({ 
      x: (x / rect.width) * 100, 
      y: (y / rect.height) * 100 
    })
  }

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)')
    setGlowPosition({ x: 50, y: 50 })
  }

  return (
    <div
      ref={cardRef}
      className={className}
      style={{
        ...style,
        position: 'relative',
        transform,
        transition: 'transform 0.1s ease-out',
        transformStyle: 'preserve-3d',
        overflow: 'hidden'
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Holographic Overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `radial-gradient(circle at ${glowPosition.x}% ${glowPosition.y}%, 
          rgba(102, 126, 234, 0.3) 0%, 
          rgba(118, 75, 162, 0.2) 25%, 
          rgba(240, 147, 251, 0.1) 50%, 
          transparent 70%)`,
        opacity: 0.8,
        pointerEvents: 'none',
        transition: 'background 0.1s ease-out'
      }} />

      {/* Rainbow Reflection */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `linear-gradient(45deg, 
          transparent 30%, 
          rgba(255, 0, 150, 0.1) 40%, 
          rgba(0, 255, 255, 0.1) 50%, 
          rgba(255, 255, 0, 0.1) 60%, 
          transparent 70%)`,
        transform: `translateX(${(glowPosition.x - 50) * 2}px) translateY(${(glowPosition.y - 50) * 2}px)`,
        opacity: 0.6,
        pointerEvents: 'none',
        transition: 'transform 0.1s ease-out'
      }} />

      {/* Shimmer Effect */}
      <div style={{
        position: 'absolute',
        top: '-50%',
        left: '-50%',
        width: '200%',
        height: '200%',
        background: 'linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.1) 50%, transparent 70%)',
        transform: `rotate(${glowPosition.x}deg)`,
        pointerEvents: 'none',
        transition: 'transform 0.3s ease-out'
      }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </div>
    </div>
  )
}

export default HolographicCard