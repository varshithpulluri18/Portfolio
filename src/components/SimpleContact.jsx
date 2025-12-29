import { useState } from 'react'
import emailjs from '@emailjs/browser'

const SimpleContact = ({ theme }) => {
  const isDark = theme === 'dark'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('')

    try {
      // EmailJS configuration
      const serviceID = 'service_ybyk3aq' // Your Service ID
      const templateID = 'template_30didnc' // Your Template ID
      const publicKey = '3OGpF-P6lXEtM_onn' // Your Public Key

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        to_email: 'pullurivarshith1234@gmail.com'
      }

      await emailjs.send(serviceID, templateID, templateParams, publicKey)
      
      setSubmitStatus('success')
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      console.error('EmailJS Error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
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
            
            {submitStatus === 'success' && (
              <div style={{
                background: 'rgba(34, 197, 94, 0.2)',
                border: '1px solid rgba(34, 197, 94, 0.5)',
                padding: '1rem',
                borderRadius: '8px',
                marginBottom: '1rem',
                color: '#22c55e'
              }}>
                ✅ Message sent successfully! I'll get back to you soon.
              </div>
            )}

            {submitStatus === 'error' && (
              <div style={{
                background: 'rgba(239, 68, 68, 0.2)',
                border: '1px solid rgba(239, 68, 68, 0.5)',
                padding: '1rem',
                borderRadius: '8px',
                marginBottom: '1rem',
                color: '#ef4444'
              }}>
                ❌ Failed to send message. Please email me directly at pullurivarshith1234@gmail.com
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={isSubmitting}
                style={{
                  padding: '1rem',
                  borderRadius: '8px',
                  border: 'none',
                  background: isDark ? 'rgba(51, 65, 85, 0.9)' : 'rgba(255,255,255,0.9)',
                  color: isDark ? '#f1f5f9' : '#333',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease',
                  opacity: isSubmitting ? 0.7 : 1
                }}
              />
              <input
                type="email"
                name="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={isSubmitting}
                style={{
                  padding: '1rem',
                  borderRadius: '8px',
                  border: 'none',
                  background: isDark ? 'rgba(51, 65, 85, 0.9)' : 'rgba(255,255,255,0.9)',
                  color: isDark ? '#f1f5f9' : '#333',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease',
                  opacity: isSubmitting ? 0.7 : 1
                }}
              />
              <textarea
                name="message"
                placeholder="Tell me about your project or opportunity..."
                value={formData.message}
                onChange={handleChange}
                required
                disabled={isSubmitting}
                rows={5}
                style={{
                  padding: '1rem',
                  borderRadius: '8px',
                  border: 'none',
                  background: isDark ? 'rgba(51, 65, 85, 0.9)' : 'rgba(255,255,255,0.9)',
                  color: isDark ? '#f1f5f9' : '#333',
                  fontSize: '1rem',
                  resize: 'vertical',
                  transition: 'all 0.3s ease',
                  opacity: isSubmitting ? 0.7 : 1
                }}
              />
              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  padding: '1rem',
                  background: isSubmitting ? '#94a3b8' : '#ffd700',
                  color: '#333',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem'
                }}
                onMouseOver={(e) => !isSubmitting && (e.target.style.transform = 'translateY(-2px)')}
                onMouseOut={(e) => !isSubmitting && (e.target.style.transform = 'translateY(0)')}
              >
                {isSubmitting ? (
                  <>
                    <div style={{
                      width: '20px',
                      height: '20px',
                      border: '2px solid #333',
                      borderTop: '2px solid transparent',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite'
                    }}></div>
                    Sending...
                  </>
                ) : (
                  <>
                    📧 Send Message
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div>
            <h3 style={{ marginBottom: '1.5rem' }}>Let's Connect</h3>
            <p style={{ marginBottom: '2rem', opacity: 0.9, lineHeight: '1.6' }}>
              I'm currently pursuing my undergraduate degree in Computer Science at University of Missouri Columbia 
              while working as a Research Assistant. I'm open to internship opportunities, research 
              collaborations, and exciting projects in full-stack development and computer vision.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontSize: '1.2rem' }}>📧</span>
                <a 
                  href="mailto:pullurivarshith1234@gmail.com"
                  style={{ 
                    color: 'white', 
                    textDecoration: 'none',
                    transition: 'opacity 0.3s ease'
                  }}
                  onMouseOver={(e) => e.target.style.opacity = '0.8'}
                  onMouseOut={(e) => e.target.style.opacity = '1'}
                >
                  pullurivarshith1234@gmail.com
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontSize: '1.2rem' }}>🎓</span>
                <span>University of Missouri Columbia</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontSize: '1.2rem' }}>📍</span>
                <span>Columbia, MO | USA</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontSize: '1.2rem' }}>📄</span>
                <a 
                  href="/Pulluri_Varshith_Resume.pdf"
                  download="Varshith_Pulluri_Resume.pdf"
                  style={{ 
                    color: 'white', 
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.opacity = '0.8'
                    e.target.style.transform = 'translateX(5px)'
                  }}
                  onMouseOut={(e) => {
                    e.target.style.opacity = '1'
                    e.target.style.transform = 'translateX(0)'
                  }}
                >
                  Download Resume <span style={{ fontSize: '0.8rem' }}>⬇️</span>
                </a>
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

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </section>
  )
}

export default SimpleContact