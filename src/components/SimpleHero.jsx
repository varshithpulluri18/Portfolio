import { useState, useEffect } from 'react'

const SimpleHero = ({ theme }) => {
  const [isVisible, setIsVisible] = useState(false)
  const [showDetails, setShowDetails] = useState(false)
  const isDark = theme === 'dark'
  
  useEffect(() => {
    // Start animations after component mounts
    setTimeout(() => setIsVisible(true), 300)
  }, [])

  const handleImageClick = () => {
    setShowDetails(!showDetails)
  }

  return (
    <section 
      onClick={handleImageClick}
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: isDark ? 
          'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)' : 
          'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)',
        color: isDark ? '#f1f5f9' : '#1e293b',
        padding: '2rem',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer'
      }}>
      {/* Subtle Background Elements */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '15%',
        width: '80px',
        height: '80px',
        background: isDark ? 'rgba(102, 126, 234, 0.05)' : 'rgba(102, 126, 234, 0.03)',
        borderRadius: '50%',
        animation: 'gentleFloat 12s ease-in-out infinite'
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '25%',
        right: '20%',
        width: '60px',
        height: '60px',
        background: isDark ? 'rgba(118, 75, 162, 0.05)' : 'rgba(118, 75, 162, 0.03)',
        borderRadius: '50%',
        animation: 'gentleFloat 15s ease-in-out infinite reverse'
      }}></div>

      {/* Main Content Container */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: '100vh',
        maxWidth: '1200px',
        margin: '0 auto',
        transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.95)',
        opacity: isVisible ? 1 : 0,
        transition: 'all 1s ease-out',
        position: 'absolute',
        top: '0',
        left: '50%',
        transform: `translateX(-50%) ${isVisible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.95)'}`
      }}>
        
        {/* Top Row - Name Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          alignItems: 'center',
          gap: '2rem',
          width: '100%',
          maxWidth: '900px',
          marginBottom: showDetails ? '2rem' : '0'
        }}>
          {/* Left Side - VARSHITH */}
          <div style={{
            textAlign: 'right',
            transform: isVisible ? 'translateX(0)' : 'translateX(-50px)',
            opacity: isVisible ? 1 : 0,
            transition: 'all 1.2s ease-out 0.2s'
          }}>
            <div style={{
              fontSize: 'clamp(2.5rem, 7vw, 5rem)',
              fontWeight: '800',
              lineHeight: '0.9',
              letterSpacing: '-0.02em',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '0.5rem'
            }}>
              VARSHITH
            </div>
            <div style={{
              fontSize: 'clamp(1.2rem, 4vw, 2.5rem)',
              fontWeight: '600',
              lineHeight: '1',
              letterSpacing: '0.1em',
              color: isDark ? 'rgba(241, 245, 249, 0.7)' : 'rgba(30, 41, 59, 0.7)',
              textTransform: 'uppercase',
              opacity: 0.6
            }}>
              &nbsp;
            </div>
          </div>

          {/* Center - Profile Picture */}
          <div style={{
            position: 'relative',
            transform: isVisible ? 'scale(1)' : 'scale(0.9)',
            transition: 'all 1.5s ease-out 0.4s',
            display: 'flex',
            justifyContent: 'center'
          }}>
            <img 
              src="/Profile.JPG"
              alt="Varshith Pulluri"
              style={{
                width: 'clamp(250px, 20vw, 300px)',
                height: 'clamp(250px, 20vw, 300px)',
                borderRadius: '20px',
                objectFit: 'cover',
                border: `3px solid ${isDark ? 'rgba(102, 126, 234, 0.3)' : 'rgba(118, 75, 162, 0.3)'}`,
                boxShadow: isDark ? 
                  '0 20px 40px rgba(0, 0, 0, 0.3)' :
                  '0 20px 40px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.3s ease',
                filter: showDetails ? 'brightness(1.1)' : 'brightness(1)'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'scale(1.02)'
                e.target.style.boxShadow = isDark ? 
                  '0 25px 50px rgba(102, 126, 234, 0.2)' :
                  '0 25px 50px rgba(118, 75, 162, 0.15)'
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'scale(1)'
                e.target.style.boxShadow = isDark ? 
                  '0 20px 40px rgba(0, 0, 0, 0.3)' :
                  '0 20px 40px rgba(0, 0, 0, 0.1)'
              }}
            />
            
            {/* Click indicator */}
            <div style={{
              position: 'absolute',
              bottom: '-15px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              color: 'white',
              padding: '8px 16px',
              borderRadius: '20px',
              fontSize: '0.8rem',
              fontWeight: '500',
              opacity: showDetails ? 0 : 0.8,
              transition: 'all 0.3s ease',
              animation: showDetails ? 'none' : 'pulse 2s ease-in-out infinite'
            }}>
              Click anywhere to learn more
            </div>
          </div>

          {/* Right Side - PULLURI */}
          <div style={{
            textAlign: 'left',
            transform: isVisible ? 'translateX(0)' : 'translateX(50px)',
            opacity: isVisible ? 1 : 0,
            transition: 'all 1.2s ease-out 0.6s'
          }}>
            <div style={{
              fontSize: 'clamp(2.5rem, 7vw, 5rem)',
              fontWeight: '800',
              lineHeight: '0.9',
              letterSpacing: '-0.02em',
              background: 'linear-gradient(135deg, #764ba2, #f093fb)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '0.5rem'
            }}>
              PULLURI
            </div>
            <div style={{
              fontSize: 'clamp(1.2rem, 4vw, 2.5rem)',
              fontWeight: '600',
              lineHeight: '1',
              letterSpacing: '0.1em',
              color: isDark ? 'rgba(241, 245, 249, 0.7)' : 'rgba(30, 41, 59, 0.7)',
              textTransform: 'uppercase',
              opacity: 0.6
            }}>
              &nbsp;
            </div>
          </div>
        </div>

        {/* Details Section - Appears Below Image */}
        <div style={{
          width: '100%',
          maxWidth: '800px',
          display: 'flex',
          justifyContent: 'center',
          marginTop: showDetails ? '2rem' : '0',
          opacity: showDetails ? 1 : 0,
          transform: showDetails ? 'translateY(0)' : 'translateY(-20px)',
          transition: 'all 0.8s ease-out'
        }}>
          <div style={{
            background: isDark ? 
              'rgba(15, 23, 42, 0.8)' : 
              'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(20px)',
            padding: '2rem',
            borderRadius: '20px',
            border: `1px solid ${isDark ? 'rgba(102, 126, 234, 0.2)' : 'rgba(118, 75, 162, 0.2)'}`,
            boxShadow: isDark ? 
              '0 20px 40px rgba(0, 0, 0, 0.3)' :
              '0 20px 40px rgba(0, 0, 0, 0.1)',
            textAlign: 'center',
            width: '100%'
          }}>
            <p style={{
              fontSize: '1.1rem',
              marginBottom: '1.5rem',
              opacity: 0.9,
              lineHeight: '1.6',
              animation: showDetails ? 'slideUp 0.6s ease-out 0.2s both' : 'none'
            }}>
              Undergraduate Computer Science Student at University of Missouri Columbia | Research Assistant | 
              Passionate about building innovative solutions and impactful applications.
            </p>

            <div style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
              animation: showDetails ? 'slideUp 0.6s ease-out 0.4s both' : 'none'
            }}>
              <a 
                href="#projects"
                style={{
                  padding: '12px 24px',
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '25px',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  transition: 'all 0.3s ease',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 8px 20px rgba(102, 126, 234, 0.3)'
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-2px) scale(1.05)'
                  e.target.style.boxShadow = '0 12px 30px rgba(102, 126, 234, 0.4)'
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0) scale(1)'
                  e.target.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.3)'
                }}
              >
                <span>🚀</span> View My Work
              </a>
              
              <a 
                href="/Pulluri_Varshith_Resume.pdf"
                download="Pulluri_Varshith_Resume.pdf"
                style={{
                  padding: '12px 24px',
                  background: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
                  color: isDark ? '#f1f5f9' : '#1e293b',
                  textDecoration: 'none',
                  borderRadius: '25px',
                  border: `2px solid ${isDark ? '#667eea' : '#764ba2'}`,
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  transition: 'all 0.3s ease',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
                onMouseOver={(e) => {
                  e.target.style.background = 'linear-gradient(135deg, #667eea, #764ba2)'
                  e.target.style.color = 'white'
                  e.target.style.transform = 'translateY(-2px) scale(1.05)'
                  e.target.style.border = '2px solid transparent'
                }}
                onMouseOut={(e) => {
                  e.target.style.background = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
                  e.target.style.color = isDark ? '#f1f5f9' : '#1e293b'
                  e.target.style.transform = 'translateY(0) scale(1)'
                  e.target.style.border = `2px solid ${isDark ? '#667eea' : '#764ba2'}`
                }}
              >
                <span>📄</span> Download Resume
              </a>
              
              <a 
                href="#contact"
                style={{
                  padding: '12px 24px',
                  background: 'transparent',
                  color: isDark ? '#f1f5f9' : '#1e293b',
                  textDecoration: 'none',
                  borderRadius: '25px',
                  border: `2px solid ${isDark ? '#667eea' : '#764ba2'}`,
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  transition: 'all 0.3s ease',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
                onMouseOver={(e) => {
                  e.target.style.background = 'linear-gradient(135deg, #667eea, #764ba2)'
                  e.target.style.color = 'white'
                  e.target.style.transform = 'translateY(-2px) scale(1.05)'
                }}
                onMouseOut={(e) => {
                  e.target.style.background = 'transparent'
                  e.target.style.color = isDark ? '#f1f5f9' : '#1e293b'
                  e.target.style.transform = 'translateY(0) scale(1)'
                }}
              >
                <span>💬</span> Get In Touch
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes gentleFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.8; transform: translateX(-50%) scale(1); }
          50% { opacity: 1; transform: translateX(-50%) scale(1.05); }
        }
        
        @keyframes slideUp {
          from { 
            opacity: 0; 
            transform: translateY(20px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        @media (max-width: 768px) {
          section > div:first-of-type > div:first-child {
            grid-template-columns: 1fr !important;
            text-align: center !important;
            gap: 2rem !important;
          }
          
          section > div:first-of-type > div:first-child > div:first-child,
          section > div:first-of-type > div:first-child > div:last-child {
            text-align: center !important;
          }
        }
      `}</style>
    </section>
  )
}

export default SimpleHero