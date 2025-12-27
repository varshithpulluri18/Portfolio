import { useState, useEffect } from 'react'
import SimpleHero from './components/SimpleHero'
import SimpleAbout from './components/SimpleAbout'
import SimpleSkills from './components/SimpleSkills'
import SimpleProjects from './components/SimpleProjects'
import SimpleContact from './components/SimpleContact'
import AnimatedBackground from './components/AnimatedBackground'
import MatrixRain from './components/MatrixRain'
import MagneticMouse from './components/MagneticMouse'
import ScrollProgress from './components/ScrollProgress'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const [theme, setTheme] = useState('light')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light'
    setTheme(savedTheme)
    document.documentElement.setAttribute('data-theme', savedTheme)
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  const handleLoadingComplete = () => {
    setIsLoading(false)
  }

  // Show loading screen first
  if (isLoading) {
    return <LoadingScreen onLoadingComplete={handleLoadingComplete} />
  }

  const isDark = theme === 'dark'
  
  return (
    <div className="App" style={{ 
      fontFamily: 'Inter, sans-serif',
      background: isDark ? '#0f172a' : '#ffffff',
      color: isDark ? '#f1f5f9' : '#1f2937',
      minHeight: '100vh',
      transition: 'all 0.3s ease',
      position: 'relative'
    }}>
      {/* CRAZY BACKGROUND ANIMATIONS */}
      <MatrixRain theme={theme} />
      <AnimatedBackground theme={theme} />
      <MagneticMouse />
      <ScrollProgress />

      {/* Modern Professional Navigation */}
      <nav style={{
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: isDark ? 'rgba(30, 30, 30, 0.95)' : 'rgba(40, 40, 40, 0.95)',
        backdropFilter: 'blur(20px)',
        padding: '12px 24px',
        borderRadius: '50px',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        gap: '2rem',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        transition: 'all 0.3s ease',
        minWidth: '600px',
        justifyContent: 'space-between'
      }}>
        {/* Left Side - Profile Picture */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <img 
            src="/Profile.JPG"
            alt="Varshith Pulluri"
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '2px solid rgba(255, 255, 255, 0.2)'
            }}
          />
        </div>

        {/* Center - Navigation Links */}
        <div style={{ 
          display: 'flex', 
          gap: '2rem', 
          alignItems: 'center',
          flex: 1,
          justifyContent: 'center'
        }}>
          {['Home', 'About', 'Projects', 'Skills'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} style={{ 
              textDecoration: 'none', 
              color: '#ffffff',
              fontSize: '0.95rem',
              fontWeight: '500',
              transition: 'all 0.3s ease',
              position: 'relative',
              padding: '8px 16px',
              borderRadius: '20px',
              opacity: 0.8
            }}
            onMouseOver={(e) => {
              e.target.style.opacity = '1'
              e.target.style.background = 'rgba(255, 255, 255, 0.1)'
              e.target.style.transform = 'translateY(-1px)'
            }}
            onMouseOut={(e) => {
              e.target.style.opacity = '0.8'
              e.target.style.background = 'transparent'
              e.target.style.transform = 'translateY(0)'
            }}
            >{item}</a>
          ))}
        </div>

        {/* Right Side - Contact Button */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <a 
            href="#contact"
            style={{
              padding: '10px 24px',
              background: 'rgba(255, 255, 255, 0.9)',
              color: '#333',
              textDecoration: 'none',
              borderRadius: '25px',
              fontSize: '0.9rem',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              display: 'inline-block',
              boxShadow: '0 4px 15px rgba(255, 255, 255, 0.2)'
            }}
            onMouseOver={(e) => {
              e.target.style.background = '#ffffff'
              e.target.style.transform = 'translateY(-2px) scale(1.02)'
              e.target.style.boxShadow = '0 6px 20px rgba(255, 255, 255, 0.3)'
            }}
            onMouseOut={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.9)'
              e.target.style.transform = 'translateY(0) scale(1)'
              e.target.style.boxShadow = '0 4px 15px rgba(255, 255, 255, 0.2)'
            }}
          >
            Contact
          </a>
          
          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme}
            style={{ 
              width: '40px',
              height: '40px',
              background: 'rgba(255, 255, 255, 0.1)', 
              color: 'white', 
              border: '1px solid rgba(255, 255, 255, 0.2)', 
              borderRadius: '50%',
              cursor: 'pointer',
              fontSize: '1.2rem',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onMouseOver={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.2)'
              e.target.style.transform = 'scale(1.1)'
            }}
            onMouseOut={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.1)'
              e.target.style.transform = 'scale(1)'
            }}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </nav>

      <main style={{ paddingTop: '100px', position: 'relative', zIndex: 1 }}>
        <div id="home">
          <SimpleHero theme={theme} />
        </div>
        <div id="about">
          <SimpleAbout theme={theme} />
        </div>
        <div id="skills">
          <SimpleSkills theme={theme} />
        </div>
        <div id="projects">
          <SimpleProjects theme={theme} />
        </div>
        <div id="contact">
          <SimpleContact theme={theme} />
        </div>
      </main>

      {/* Simple Footer */}
      <footer style={{
        background: isDark ? 'linear-gradient(135deg, #1e293b, #334155)' : 'linear-gradient(135deg, #333, #555)',
        color: 'white',
        textAlign: 'center',
        padding: '1.5rem',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(45deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))',
          animation: 'gradientShift 5s ease-in-out infinite'
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ 
            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
            fontWeight: '700',
            letterSpacing: '0.05em',
            background: 'linear-gradient(135deg, #667eea, #764ba2, #f093fb)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: 0,
            fontFamily: '"Inter", sans-serif',
            textTransform: 'uppercase',
            textShadow: '0 0 30px rgba(102, 126, 234, 0.3)'
          }}>
            Varshith Pulluri Portfolio
          </h2>
        </div>
      </footer>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  )
}

export default App