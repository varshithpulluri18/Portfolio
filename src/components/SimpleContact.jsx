import { useState } from 'react'

const SimpleContact = ({ theme }) => {
  const isDark = theme === 'dark'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Message sent! (This is a demo)')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section style={{
      padding: '5rem 2rem',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ 
          fontSize: '2.5rem', 
          marginBottom: '3rem',
          textAlign: 'center',
          fontWeight: 'bold'
        }}>
          Get In Touch
        </h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
          gap: '3rem',
          alignItems: 'start'
        }}>
          {/* Contact Form */}
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            padding: '2rem',
            borderRadius: '15px',
            backdropFilter: 'blur(10px)'
          }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Send Me a Message</h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                style={{
                  padding: '1rem',
                  borderRadius: '5px',
                  border: 'none',
                  background: isDark ? 'rgba(51, 65, 85, 0.9)' : 'rgba(255,255,255,0.9)',
                  color: isDark ? '#f1f5f9' : '#333'
                }}
              />
              <input
                type="email"
                name="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={handleChange}
                required
                style={{
                  padding: '1rem',
                  borderRadius: '5px',
                  border: 'none',
                  background: isDark ? 'rgba(51, 65, 85, 0.9)' : 'rgba(255,255,255,0.9)',
                  color: isDark ? '#f1f5f9' : '#333'
                }}
              />
              <textarea
                name="message"
                placeholder="Tell me about your project..."
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                style={{
                  padding: '1rem',
                  borderRadius: '5px',
                  border: 'none',
                  background: isDark ? 'rgba(51, 65, 85, 0.9)' : 'rgba(255,255,255,0.9)',
                  color: isDark ? '#f1f5f9' : '#333',
                  resize: 'vertical'
                }}
              />
              <button
                type="submit"
                style={{
                  padding: '1rem',
                  background: '#ffd700',
                  color: '#333',
                  border: 'none',
                  borderRadius: '5px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'transform 0.3s ease'
                }}
                onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div>
            <h3 style={{ marginBottom: '1.5rem' }}>Let's Connect</h3>
            <p style={{ marginBottom: '2rem', opacity: 0.9 }}>
              I'm currently pursuing my MS in Computer Science at University of Missouri Columbia 
              while working as a Research Assistant. I'm open to internship opportunities, research 
              collaborations, and exciting projects in full-stack development and computer vision.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontSize: '1.2rem' }}>📧</span>
                <span>pullurivarshith1234@gmail.com</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontSize: '1.2rem' }}>🎓</span>
                <span>University of Missouri Columbia</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontSize: '1.2rem' }}>📍</span>
                <span>Columbia, MO | USA</span>
              </div>
            </div>

            <div style={{
              background: 'rgba(255,255,255,0.1)',
              padding: '1.5rem',
              borderRadius: '10px',
              backdropFilter: 'blur(10px)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                <div style={{ 
                  width: '10px', 
                  height: '10px', 
                  background: '#00ff00', 
                  borderRadius: '50%', 
                  marginRight: '0.5rem',
                  animation: 'pulse 2s infinite'
                }}></div>
                <span style={{ fontWeight: 'bold' }}>Available for opportunities</span>
              </div>
              <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>
                Open to research collaborations, internships, and full-stack development projects.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SimpleContact