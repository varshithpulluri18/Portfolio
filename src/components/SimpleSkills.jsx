import { useState, useEffect } from 'react'

const SimpleSkills = ({ theme }) => {
  const isDark = theme === 'dark'
  const [isVisible, setIsVisible] = useState(false)
  const [animatedSkills, setAnimatedSkills] = useState(new Set())

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          // Animate skills one by one
          setTimeout(() => {
            skillCategories.forEach((_, categoryIndex) => {
              setTimeout(() => {
                setAnimatedSkills(prev => new Set([...prev, categoryIndex]))
              }, categoryIndex * 200)
            })
          }, 500)
        }
      },
      { threshold: 0.1 }
    )

    const skillsSection = document.getElementById('skills-section')
    if (skillsSection) {
      observer.observe(skillsSection)
    }

    return () => {
      if (skillsSection) {
        observer.unobserve(skillsSection)
      }
    }
  }, [])

  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["C", "C++", "Python", "JavaScript", "HTML", "CSS", "SQL"]
    },
    {
      title: "Frameworks & Libraries",
      skills: ["React", "Node.js", "Express", "Flask", "FastAPI", "pandas", "NumPy", "OpenCV"]
    },
    {
      title: "Developer Tools",
      skills: ["Git", "Docker", "VS Code", "Visual Studio", "IntelliJ", "Eclipse"]
    },
    {
      title: "Databases & Technologies",
      skills: ["MongoDB", "MySQL", "SQL Server", "Entity Framework", "JWT", "Tailwind CSS"]
    },
    {
      title: "Digital Media Tools",
      skills: ["Adobe Photoshop", "Illustrator", "Premiere Pro", "Audacity", "Figma", "Canva"]
    }
  ]

  return (
    <section id="skills-section" style={{
      padding: '5rem 2rem',
      background: isDark ? '#1e293b' : '#f8f9fa',
      transition: 'background 0.3s ease'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ 
          fontSize: '2.5rem', 
          marginBottom: '3rem',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontWeight: 'bold',
          transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
          opacity: isVisible ? 1 : 0,
          transition: 'all 0.8s ease-out'
        }}>
          Technical Skills
        </h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          {skillCategories.map((category, index) => (
            <div key={index} style={{
              background: isDark ? '#334155' : 'white',
              padding: '2rem',
              borderRadius: '15px',
              boxShadow: isDark ? '0 10px 30px rgba(0,0,0,0.3)' : '0 10px 30px rgba(0,0,0,0.1)',
              transition: 'all 0.5s ease',
              transform: animatedSkills.has(index) ? 'translateY(0) scale(1)' : 'translateY(50px) scale(0.9)',
              opacity: animatedSkills.has(index) ? 1 : 0
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)'
              e.currentTarget.style.boxShadow = isDark ? '0 20px 40px rgba(0,0,0,0.4)' : '0 20px 40px rgba(0,0,0,0.15)'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)'
              e.currentTarget.style.boxShadow = isDark ? '0 10px 30px rgba(0,0,0,0.3)' : '0 10px 30px rgba(0,0,0,0.1)'
            }}
            >
              <h3 style={{ 
                color: isDark ? '#f1f5f9' : '#333', 
                marginBottom: '1.5rem',
                fontSize: '1.2rem',
                fontWeight: 'bold'
              }}>
                {category.title}
              </h3>
              <div style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: '0.5rem',
                justifyContent: 'center'
              }}>
                {category.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} style={{
                    padding: '0.5rem 1rem',
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    color: 'white',
                    borderRadius: '20px',
                    fontSize: '0.9rem',
                    fontWeight: '500',
                    transition: 'all 0.3s ease',
                    transform: animatedSkills.has(index) ? 'scale(1)' : 'scale(0)',
                    transitionDelay: `${skillIndex * 0.1}s`,
                    cursor: 'pointer'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'scale(1.1) translateY(-2px)'
                    e.target.style.boxShadow = '0 5px 15px rgba(102, 126, 234, 0.4)'
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'scale(1) translateY(0)'
                    e.target.style.boxShadow = 'none'
                  }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Experience Highlight with Animation */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          padding: '2rem',
          borderRadius: '15px',
          color: 'white',
          textAlign: 'center',
          transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(50px) scale(0.9)',
          opacity: isVisible ? 1 : 0,
          transition: 'all 0.8s ease-out 1s'
        }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Current Experience</h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '2rem',
            marginTop: '1.5rem'
          }}>
            {[
              {
                title: 'Research Assistant',
                company: 'University of Missouri Columbia',
                description: 'Large-scale hydrological data processing',
                period: 'Oct 2025 - Present'
              },
              {
                title: 'Peer Learning Assistant',
                company: 'Department of Computer Science',
                description: 'Supporting CS students & coursework',
                period: 'Aug 2025 - Present'
              }
            ].map((experience, index) => (
              <div key={index} style={{
                transform: isVisible ? 'translateX(0)' : `translateX(${index % 2 === 0 ? '-50px' : '50px'})`,
                opacity: isVisible ? 1 : 0,
                transition: `all 0.8s ease-out ${1.2 + index * 0.2}s`
              }}>
                <h4 style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>{experience.title}</h4>
                <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>
                  {experience.company}<br/>
                  {experience.description}<br/>
                  {experience.period}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SimpleSkills