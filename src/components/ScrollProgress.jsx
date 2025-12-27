import { useState, useEffect } from 'react'

const ScrollProgress = () => {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollPx = document.documentElement.scrollTop
      const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const scrolled = scrollPx / winHeightPx
      setScrollProgress(scrolled)
    }

    window.addEventListener('scroll', updateScrollProgress)
    return () => window.removeEventListener('scroll', updateScrollProgress)
  }, [])

  return (
    <>
      {/* Progress Bar */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '4px',
        background: 'rgba(255, 255, 255, 0.1)',
        zIndex: 1000,
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{
          height: '100%',
          background: 'linear-gradient(90deg, #667eea, #764ba2, #f093fb)',
          width: `${scrollProgress * 100}%`,
          transition: 'width 0.1s ease-out',
          boxShadow: '0 0 10px rgba(102, 126, 234, 0.5)'
        }} />
      </div>

      {/* Scroll Indicator Circle */}
      <div style={{
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        border: '2px solid rgba(102, 126, 234, 0.3)'
      }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      onMouseOver={(e) => {
        e.target.style.transform = 'scale(1.1)'
        e.target.style.background = 'rgba(102, 126, 234, 0.2)'
      }}
      onMouseOut={(e) => {
        e.target.style.transform = 'scale(1)'
        e.target.style.background = 'rgba(255, 255, 255, 0.1)'
      }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle
            cx="12"
            cy="12"
            r="10"
            stroke="rgba(102, 126, 234, 0.8)"
            strokeWidth="2"
            fill="none"
            strokeDasharray="63"
            strokeDashoffset={63 - (scrollProgress * 63)}
            transform="rotate(-90 12 12)"
            style={{ transition: 'stroke-dashoffset 0.1s ease-out' }}
          />
          <path
            d="M12 8l-4 4h8l-4-4z"
            fill="rgba(102, 126, 234, 0.8)"
          />
        </svg>
      </div>
    </>
  )
}

export default ScrollProgress