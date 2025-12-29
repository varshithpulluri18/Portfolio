import { useState, useEffect } from 'react'

const SimpleProjects = ({ theme }) => {
  const isDark = theme === 'dark'
  const [isVisible, setIsVisible] = useState(false)
  const [visibleProjects, setVisibleProjects] = useState(new Set())

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          // Animate projects one by one
          projects.forEach((_, index) => {
            setTimeout(() => {
              setVisibleProjects(prev => new Set([...prev, index]))
            }, index * 300)
          })
        }
      },
      { threshold: 0.1 }
    )

    const projectsSection = document.getElementById('projects-section')
    if (projectsSection) {
      observer.observe(projectsSection)
    }

    return () => {
      if (projectsSection) {
        observer.unobserve(projectsSection)
      }
    }
  }, [])
  const projects = [
    {
      title: "TaskFlow Team Collaboration Platform",
      description: "Full-stack team workspace with Kanban boards, secure JWT authentication, and glassmorphism UI. Built for multiple teams with invite-code joins and streamlined task management.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop&auto=format&q=80",
      technologies: ["React", "Node.js", "Express", "MongoDB", "JWT", "Tailwind CSS"],
      github: "https://github.com/krishna684/FS25_web_dev_final_project.git",
      live: null
    },
    {
      title: "Crosswalk Paint Assessment",
      description: "Computer vision system using OpenCV and Python to analyze crosswalk paint condition. Automated repaint decision-making with objective metrics for paint coverage and visibility.",
      image: "/man-crossing-street.jpg",
      technologies: ["Python", "OpenCV", "NumPy", "Computer Vision"],
      github: "https://github.com/varshithpulluri18/Crosswalk-Paint-Assessment.git",
      live: null
    },
    {
      title: "iFINANCE Web Application",
      description: "MVC-based financial management system with role-based authentication, dynamic reporting, and PDF export functionality. Built with ASP.NET and SQL Server.",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop&auto=format&q=80",
      technologies: ["ASP.NET MVC", "C#", "SQL Server", "Entity Framework"],
      github: "https://github.com/varshithpulluri/ifinance",
      live: "https://ifinance-demo.com"
    },
    {
      title: "Clinic Database Management System",
      description: "Normalized MySQL database system for hospital management with Python interface. Features appointment scheduling, prescription management, and administrative reporting.",
      image: "/clinical.jpeg",
      technologies: ["Python", "MySQL", "mysql-connector"],
      github: "https://github.com/varshithpulluri18/Clinic_DB_Project.git",
      live: null
    }
  ]

  return (
    <section id="projects-section" style={{
      padding: '5rem 2rem',
      background: isDark ? '#0f172a' : 'white',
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
          Featured Projects
        </h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', 
          gap: '2.5rem',
          alignItems: 'stretch'
        }}>
          {projects.map((project, index) => (
            <div key={index} style={{
              background: isDark ? '#1e293b' : 'white',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: isDark ? '0 15px 35px rgba(0,0,0,0.2)' : '0 15px 35px rgba(0,0,0,0.08)',
              transition: 'all 0.5s ease',
              transform: visibleProjects.has(index) ? 'translateY(0) scale(1)' : 'translateY(50px) scale(0.9)',
              opacity: visibleProjects.has(index) ? 1 : 0,
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
              border: isDark ? '1px solid rgba(102, 126, 234, 0.1)' : '1px solid rgba(0,0,0,0.05)'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)'
              e.currentTarget.style.boxShadow = isDark ? '0 25px 50px rgba(102, 126, 234, 0.15)' : '0 25px 50px rgba(102, 126, 234, 0.1)'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)'
              e.currentTarget.style.boxShadow = isDark ? '0 15px 35px rgba(0,0,0,0.2)' : '0 15px 35px rgba(0,0,0,0.08)'
            }}
            >
              {/* Image Section */}
              <div style={{ 
                position: 'relative', 
                overflow: 'hidden',
                height: '220px',
                flexShrink: 0
              }}>
                <img 
                  src={project.image} 
                  alt={project.title}
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover',
                    transition: 'transform 0.3s ease'
                  }}
                  onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                  onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                />
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'linear-gradient(45deg, rgba(102, 126, 234, 0.9), rgba(118, 75, 162, 0.9))',
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                onMouseOver={(e) => e.target.style.opacity = 1}
                onMouseOut={(e) => e.target.style.opacity = 0}
                >
                  <span style={{ 
                    color: 'white', 
                    fontSize: '1.1rem', 
                    fontWeight: '600',
                    textAlign: 'center'
                  }}>
                    🚀 View Project
                  </span>
                </div>
              </div>
              
              {/* Content Section */}
              <div style={{ 
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                flexGrow: 1,
                justifyContent: 'space-between'
              }}>
                {/* Title and Description */}
                <div>
                  <h3 style={{ 
                    color: isDark ? '#f1f5f9' : '#1e293b', 
                    marginBottom: '1rem',
                    fontSize: '1.4rem',
                    fontWeight: '700',
                    lineHeight: '1.3',
                    minHeight: '2.8rem',
                    display: 'flex',
                    alignItems: 'center'
                  }}>{project.title}</h3>
                  
                  <p style={{ 
                    color: isDark ? '#cbd5e1' : '#64748b', 
                    marginBottom: '1.5rem', 
                    fontSize: '0.95rem',
                    lineHeight: '1.6',
                    minHeight: '4.8rem',
                    display: 'flex',
                    alignItems: 'flex-start'
                  }}>
                    {project.description}
                  </p>
                </div>

                {/* Technologies */}
                <div style={{ 
                  display: 'flex', 
                  flexWrap: 'wrap', 
                  gap: '0.5rem', 
                  marginBottom: '2rem',
                  minHeight: '3rem',
                  alignContent: 'flex-start'
                }}>
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} style={{
                      padding: '0.4rem 0.8rem',
                      background: isDark ? 'rgba(102, 126, 234, 0.1)' : 'rgba(102, 126, 234, 0.08)',
                      borderRadius: '20px',
                      fontSize: '0.8rem',
                      color: isDark ? '#a5b4fc' : '#4f46e5',
                      fontWeight: '500',
                      transition: 'all 0.2s ease',
                      border: isDark ? '1px solid rgba(102, 126, 234, 0.2)' : '1px solid rgba(102, 126, 234, 0.15)'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.background = 'linear-gradient(135deg, #667eea, #764ba2)'
                      e.target.style.color = 'white'
                      e.target.style.transform = 'scale(1.05)'
                      e.target.style.border = '1px solid transparent'
                    }}
                    onMouseOut={(e) => {
                      e.target.style.background = isDark ? 'rgba(102, 126, 234, 0.1)' : 'rgba(102, 126, 234, 0.08)'
                      e.target.style.color = isDark ? '#a5b4fc' : '#4f46e5'
                      e.target.style.transform = 'scale(1)'
                      e.target.style.border = isDark ? '1px solid rgba(102, 126, 234, 0.2)' : '1px solid rgba(102, 126, 234, 0.15)'
                    }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div style={{ 
                  display: 'flex', 
                  gap: '1rem',
                  alignItems: 'center',
                  justifyContent: 'flex-start'
                }}>
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: '0.75rem 1.5rem',
                      background: isDark ? '#374151' : '#f8fafc',
                      color: isDark ? '#f1f5f9' : '#374151',
                      textDecoration: 'none',
                      borderRadius: '12px',
                      fontSize: '0.9rem',
                      fontWeight: '600',
                      transition: 'all 0.3s ease',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      border: isDark ? '1px solid #4b5563' : '1px solid #e2e8f0'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.background = isDark ? '#4b5563' : '#e2e8f0'
                      e.target.style.transform = 'translateY(-2px)'
                      e.target.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)'
                    }}
                    onMouseOut={(e) => {
                      e.target.style.background = isDark ? '#374151' : '#f8fafc'
                      e.target.style.transform = 'translateY(0)'
                      e.target.style.boxShadow = 'none'
                    }}
                  >
                    <span>📂</span> GitHub
                  </a>
                  {project.live && (
                    <a 
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        padding: '0.75rem 1.5rem',
                        background: 'linear-gradient(135deg, #667eea, #764ba2)',
                        color: 'white',
                        textDecoration: 'none',
                        borderRadius: '12px',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        transition: 'all 0.3s ease',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
                      }}
                      onMouseOver={(e) => {
                        e.target.style.transform = 'translateY(-2px) scale(1.02)'
                        e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)'
                      }}
                      onMouseOut={(e) => {
                        e.target.style.transform = 'translateY(0) scale(1)'
                        e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)'
                      }}
                    >
                      <span>🚀</span> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SimpleProjects