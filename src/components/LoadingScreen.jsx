import { useState, useEffect } from 'react'

const LoadingScreen = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const [loadingText, setLoadingText] = useState('Initializing...')

  const loadingStages = [
    'Initializing...',
    'Loading Assets...',
    'Connecting Systems...',
    'Preparing Experience...',
    'Almost Ready...',
    'Welcome!'
  ]

  useEffect(() => {
    let currentStage = 0
    
    const interval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + Math.random() * 12 + 3
        
        // Update loading text based on progress
        const stageIndex = Math.floor((newProgress / 100) * loadingStages.length)
        if (stageIndex < loadingStages.length) {
          setLoadingText(loadingStages[stageIndex])
        }
        
        if (newProgress >= 100) {
          clearInterval(interval)
          setLoadingText('Complete!')
          setTimeout(() => {
            setIsVisible(false)
            onLoadingComplete()
          }, 800)
          return 100
        }
        return newProgress
      })
    }, 120)

    return () => clearInterval(interval)
  }, [onLoadingComplete])

  if (!isVisible) return null

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      color: 'white',
      opacity: progress >= 100 ? 0 : 1,
      transition: 'opacity 0.8s ease-out',
      overflow: 'hidden'
    }}>
      {/* Matrix Background Effect */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: `
          repeating-linear-gradient(
            90deg,
            transparent,
            transparent 98px,
            rgba(102, 126, 234, 0.03) 100px
          ),
          repeating-linear-gradient(
            0deg,
            transparent,
            transparent 98px,
            rgba(102, 126, 234, 0.03) 100px
          )
        `,
        animation: 'matrixGrid 20s linear infinite'
      }} />

      {/* Animated Logo */}
      <div style={{
        fontSize: '4rem',
        fontWeight: 'bold',
        marginBottom: '2rem',
        background: 'linear-gradient(45deg, #667eea, #764ba2, #f093fb)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundSize: '200% 200%',
        animation: 'logoGlow 3s ease-in-out infinite, gradientShift 4s ease-in-out infinite',
        textShadow: '0 0 30px rgba(102, 126, 234, 0.5)',
        letterSpacing: '0.1em'
      }}>
        VP
      </div>

      {/* Holographic Ring */}
      <div style={{
        width: '200px',
        height: '200px',
        border: '2px solid rgba(102, 126, 234, 0.3)',
        borderRadius: '50%',
        position: 'relative',
        marginBottom: '2rem',
        animation: 'spin 3s linear infinite'
      }}>
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '150px',
          height: '150px',
          border: '1px solid rgba(118, 75, 162, 0.4)',
          borderRadius: '50%',
          animation: 'spin 2s linear infinite reverse'
        }}>
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '100px',
            height: '100px',
            border: '1px solid rgba(240, 147, 251, 0.5)',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
        </div>
      </div>

      {/* Loading Text */}
      <div style={{
        fontSize: '1.4rem',
        marginBottom: '2rem',
        opacity: 0.9,
        animation: 'textPulse 2s ease-in-out infinite',
        textAlign: 'center',
        letterSpacing: '0.05em'
      }}>
        {loadingText}
      </div>

      {/* Progress Bar Container */}
      <div style={{
        width: '400px',
        height: '6px',
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '3px',
        overflow: 'hidden',
        marginBottom: '1rem',
        position: 'relative',
        boxShadow: 'inset 0 0 10px rgba(0, 0, 0, 0.3)'
      }}>
        {/* Progress Fill */}
        <div style={{
          width: `${progress}%`,
          height: '100%',
          background: 'linear-gradient(90deg, #667eea, #764ba2, #f093fb)',
          borderRadius: '3px',
          transition: 'width 0.3s ease-out',
          boxShadow: '0 0 20px rgba(102, 126, 234, 0.6)',
          position: 'relative'
        }}>
          {/* Shimmer Effect */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: '-100%',
            width: '100%',
            height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent)',
            animation: 'shimmer 2s ease-in-out infinite'
          }} />
        </div>
      </div>

      {/* Progress Percentage */}
      <div style={{
        fontSize: '1.1rem',
        opacity: 0.8,
        fontFamily: 'monospace',
        letterSpacing: '0.1em'
      }}>
        {Math.round(progress)}%
      </div>

      {/* Floating Code Particles */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none'
      }}>
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              color: 'rgba(102, 126, 234, 0.4)',
              fontSize: '12px',
              fontFamily: 'monospace',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `codeFloat ${4 + Math.random() * 6}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`
            }}
          >
            {['01', '10', '11', '00', 'VP', '{}', '[]', '<>', '//', '**'][Math.floor(Math.random() * 10)]}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes logoGlow {
          0%, 100% { transform: scale(1); filter: brightness(1); }
          50% { transform: scale(1.05); filter: brightness(1.2); }
        }
        
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes textPulse {
          0%, 100% { opacity: 0.9; }
          50% { opacity: 1; }
        }
        
        @keyframes shimmer {
          0% { left: -100%; }
          100% { left: 100%; }
        }
        
        @keyframes codeFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.2; }
          25% { transform: translateY(-20px) rotate(90deg); opacity: 0.6; }
          50% { transform: translateY(-40px) rotate(180deg); opacity: 0.8; }
          75% { transform: translateY(-20px) rotate(270deg); opacity: 0.6; }
        }
        
        @keyframes matrixGrid {
          0% { transform: translate(0, 0); }
          100% { transform: translate(100px, 100px); }
        }
      `}</style>
    </div>
  )
}

export default LoadingScreen