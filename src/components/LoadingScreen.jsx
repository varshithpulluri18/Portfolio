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

      {/* Matrix Code Background */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none',
        opacity: 0.3
      }}>
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${Math.random() * 100}%`,
              top: '-100px',
              color: '#667eea',
              fontSize: '14px',
              fontFamily: 'monospace',
              animation: `matrixFall ${3 + Math.random() * 4}s linear infinite`,
              animationDelay: `${Math.random() * 3}s`
            }}
          >
            {['const', 'function', 'return', 'import', 'export', 'class', 'async', 'await', 'let', 'var', 'if', 'else', 'for', 'while', 'try', 'catch', '{', '}', '()', '=>', '===', '!=='][Math.floor(Math.random() * 22)]}
          </div>
        ))}
      </div>

      {/* Modern Logo Animation */}
      <div style={{
        fontSize: '3rem',
        fontWeight: '800',
        marginBottom: '2rem',
        background: 'linear-gradient(135deg, #667eea, #764ba2, #f093fb)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundSize: '200% 200%',
        animation: 'logoMatrix 2s ease-in-out infinite, gradientShift 3s ease-in-out infinite',
        letterSpacing: '0.1em',
        textShadow: '0 0 30px rgba(102, 126, 234, 0.5)',
        fontFamily: '"Courier New", monospace',
        textAlign: 'center'
      }}>
        VARSHITH PULLURI
      </div>

      {/* Code Brackets Animation */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '2rem',
        marginBottom: '3rem',
        fontSize: '2rem',
        fontFamily: 'monospace',
        color: '#667eea'
      }}>
        <span style={{ animation: 'bracketPulse 2s ease-in-out infinite' }}>{`{`}</span>
        <div style={{
          display: 'flex',
          gap: '0.5rem'
        }}>
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              style={{
                width: '8px',
                height: '8px',
                background: '#667eea',
                borderRadius: '50%',
                animation: `codeDot 1.5s ease-in-out infinite`,
                animationDelay: `${i * 0.3}s`
              }}
            />
          ))}
        </div>
        <span style={{ animation: 'bracketPulse 2s ease-in-out infinite 1s' }}>{`}`}</span>
      </div>

      {/* Professional Loading Text */}
      <div style={{
        fontSize: '1.2rem',
        marginBottom: '2rem',
        opacity: 0.9,
        animation: 'typewriter 2s ease-in-out infinite',
        textAlign: 'center',
        letterSpacing: '0.1em',
        fontFamily: '"Courier New", monospace',
        color: '#a5b4fc'
      }}>
        <span style={{ color: '#667eea' }}>$</span> {loadingText}
        <span style={{ 
          animation: 'blink 1s infinite',
          color: '#667eea'
        }}>_</span>
      </div>

      {/* Matrix-Style Progress Bar */}
      <div style={{
        width: '350px',
        height: '6px',
        background: 'rgba(102, 126, 234, 0.1)',
        borderRadius: '3px',
        overflow: 'hidden',
        marginBottom: '1rem',
        position: 'relative',
        border: '1px solid rgba(102, 126, 234, 0.2)'
      }}>
        <div style={{
          width: `${progress}%`,
          height: '100%',
          background: 'linear-gradient(90deg, #667eea, #764ba2, #f093fb)',
          borderRadius: '3px',
          transition: 'width 0.3s ease-out',
          boxShadow: '0 0 15px rgba(102, 126, 234, 0.6)',
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '30px',
            height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.8), transparent)',
            animation: progress < 100 ? 'matrixShimmer 2s ease-in-out infinite' : 'none'
          }} />
        </div>
      </div>

      {/* Progress Percentage */}
      <div style={{
        fontSize: '1rem',
        opacity: 0.7,
        fontFamily: '"Courier New", monospace',
        letterSpacing: '0.1em',
        color: '#a5b4fc'
      }}>
        [{Math.round(progress)}%] Loading...
      </div>

      {/* Floating Code Elements */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none'
      }}>
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              color: 'rgba(102, 126, 234, 0.3)',
              fontSize: '12px',
              fontFamily: 'monospace',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `codeFloat ${4 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`
            }}
          >
            {['console.log()', 'npm install', 'git commit', 'function()', 'const x =', 'return true', '// TODO', '/* VP */', 'async/await', 'import React'][Math.floor(Math.random() * 10)]}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes matrixFall {
          0% { 
            transform: translateY(-100px); 
            opacity: 0; 
          }
          10% { 
            opacity: 1; 
          }
          90% { 
            opacity: 1; 
          }
          100% { 
            transform: translateY(calc(100vh + 100px)); 
            opacity: 0; 
          }
        }
        
        @keyframes logoMatrix {
          0%, 100% { 
            transform: scale(1) rotateY(0deg); 
            filter: brightness(1); 
          }
          50% { 
            transform: scale(1.05) rotateY(5deg); 
            filter: brightness(1.2); 
          }
        }
        
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes bracketPulse {
          0%, 100% { 
            transform: scale(1); 
            opacity: 0.7; 
          }
          50% { 
            transform: scale(1.2); 
            opacity: 1; 
          }
        }
        
        @keyframes codeDot {
          0%, 100% { 
            transform: scale(1); 
            opacity: 0.5; 
          }
          50% { 
            transform: scale(1.5); 
            opacity: 1; 
          }
        }
        
        @keyframes typewriter {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        
        @keyframes matrixShimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(350px); }
        }
        
        @keyframes codeFloat {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg); 
            opacity: 0.3; 
          }
          25% { 
            transform: translateY(-15px) rotate(5deg); 
            opacity: 0.7; 
          }
          50% { 
            transform: translateY(-30px) rotate(-5deg); 
            opacity: 1; 
          }
          75% { 
            transform: translateY(-15px) rotate(3deg); 
            opacity: 0.7; 
          }
        }
      `}</style>
    </div>
  )
}

export default LoadingScreen