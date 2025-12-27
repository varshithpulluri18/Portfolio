import { useEffect, useRef } from 'react'

const MatrixRain = ({ theme }) => {
  const canvasRef = useRef(null)
  const isDark = theme === 'dark'

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationFrameId

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    // Optimized Matrix characters
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()_+-=[]{}|;:,.<>?/~`VP".split("")
    const fontSize = 14
    const columns = Math.floor(canvas.width / fontSize)
    const drops = []

    // Initialize drops with random starting positions
    for (let x = 0; x < columns; x++) {
      drops[x] = Math.random() * -50
    }

    const draw = () => {
      // Create trailing effect - optimized
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.08)' : 'rgba(255, 255, 255, 0.08)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.font = fontSize + 'px "Courier New", monospace'

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)]
        const x = i * fontSize
        const y = drops[i] * fontSize

        // Simplified gradient effect
        ctx.fillStyle = isDark ? 
          `rgba(102, 126, 234, ${Math.max(0.3, 1 - (drops[i] % 20) * 0.05)})` :
          `rgba(118, 75, 162, ${Math.max(0.2, 0.8 - (drops[i] % 20) * 0.04)})`

        ctx.fillText(text, x, y)

        // Reset drop to top with some randomness
        if (y > canvas.height && Math.random() > 0.98) {
          drops[i] = Math.random() * -10
        }
        drops[i]++
      }
    }

    const animate = () => {
      draw()
      animationFrameId = requestAnimationFrame(animate)
    }

    resizeCanvas()
    animate()

    window.addEventListener('resize', resizeCanvas)

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [isDark])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: -2,
        opacity: isDark ? 0.3 : 0.15
      }}
    />
  )
}

export default MatrixRain