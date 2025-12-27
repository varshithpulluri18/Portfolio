import { useState, useEffect } from 'react'

const SimpleAbout = ({ theme }) => {
  const isDark = theme === 'dark'
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const aboutSection = document.getElementById('about-section')
    if (aboutSection) {
      observer.observe(aboutSection)
    }

    return () => {
      if (aboutSection) {
        observer.unobserve(aboutSection)
      }
    }
  }, [])
  return (
    <section id="about-section" style={{
      padding: '5rem 2rem',
      background: isDark ? '#1e293b' : '#f8f9fa',
      textAlign: 'center',
      transition: 'background 0.3s ease'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ 
          fontSize: '2.5rem', 
          marginBottom: '2rem',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontWeight: 'bold',
          transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
          opacity: isVisible ? 1 : 0,
          transition: 'all 0.8s ease-out'
        }}>
          About Me
        </h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '3rem',
          alignItems: 'center',
          marginBottom: '3rem'
        }}>
          <div style={{ 
            textAlign: 'left',
            transform: isVisible ? 'translateX(0)' : 'translateX(-50px)',
            opacity: isVisible ? 1 : 0,
            transition: 'all 0.8s ease-out 0.2s'
          }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: isDark ? '#f1f5f9' : '#333' }}>My Journey</h3>
            <p style={{ color: isDark ? '#cbd5e1' : '#666', lineHeight: '1.6', marginBottom: '1rem' }}>
              I'm Varshith Pulluri, currently pursuing my undergraduate degree in Computer Science at University of Missouri Columbia. 
              I completed my first two years of Bachelor's in Computer Science from SR International Institute of Tech in India, 
              and now I'm expanding my expertise in advanced computing concepts.
            </p>
            <p style={{ color: isDark ? '#cbd5e1' : '#666', lineHeight: '1.6' }}>
              As a Research Assistant and Peer Learning Assistant at Mizzou, I work with large-scale data processing 
              and help fellow students master core CS concepts. I love building full-stack applications and 
              exploring computer vision, always eager to tackle complex challenges with innovative solutions.
            </p>
          </div>
          
          <div style={{
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            borderRadius: '15px',
            padding: '2rem',
            color: 'white',
            transform: isVisible ? 'translateX(0) scale(1)' : 'translateX(50px) scale(0.9)',
            opacity: isVisible ? 1 : 0,
            transition: 'all 0.8s ease-out 0.4s'
          }}>
            <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Quick Stats</h4>
            <div style={{ display: 'grid', gap: '0.5rem' }}>
              {[
                { label: 'Major Projects', value: '4+' },
                { label: 'Research Experience', value: 'Current' },
                { label: 'Technologies', value: '15+' },
                { label: 'Data Points Processed', value: '3,833' }
              ].map((stat, index) => (
                <div key={index} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                  opacity: isVisible ? 1 : 0,
                  transition: `all 0.6s ease-out ${0.6 + index * 0.1}s`
                }}>
                  <span>{stat.label}</span>
                  <span style={{ fontWeight: 'bold' }}>{stat.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '2rem' 
        }}>
          {[
            { title: 'Problem Solver', desc: 'Love tackling complex challenges with creative solutions' },
            { title: 'Quick Learner', desc: 'Always eager to learn new technologies and frameworks' },
            { title: 'Team Player', desc: 'Enjoy collaborating and contributing to team projects' },
            { title: 'Detail Oriented', desc: 'Focus on writing clean, efficient, and maintainable code' }
          ].map((feature, index) => (
            <div key={index} style={{
              background: isDark ? '#334155' : 'white',
              padding: '2rem',
              borderRadius: '10px',
              boxShadow: isDark ? '0 5px 15px rgba(0,0,0,0.3)' : '0 5px 15px rgba(0,0,0,0.1)',
              transition: 'all 0.3s ease',
              transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
              opacity: isVisible ? 1 : 0,
              transitionDelay: `${0.8 + index * 0.1}s`
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)'
              e.currentTarget.style.boxShadow = isDark ? '0 15px 30px rgba(0,0,0,0.4)' : '0 15px 30px rgba(0,0,0,0.2)'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)'
              e.currentTarget.style.boxShadow = isDark ? '0 5px 15px rgba(0,0,0,0.3)' : '0 5px 15px rgba(0,0,0,0.1)'
            }}
            >
              <h4 style={{ color: isDark ? '#f1f5f9' : '#333', marginBottom: '1rem' }}>{feature.title}</h4>
              <p style={{ color: isDark ? '#cbd5e1' : '#666', fontSize: '0.9rem' }}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SimpleAbout