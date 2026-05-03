import { useEffect, useRef } from 'react'

export default function ChatBubblesSvg() {
  const ref = useRef(null)

  useEffect(() => {
    if (ref.current) {
      const paths = ref.current.querySelectorAll('path, rect, line')
      paths.forEach((path, i) => {
        if (path.getTotalLength) {
          const len = path.getTotalLength()
          path.style.strokeDasharray = len
          path.style.strokeDashoffset = len
          path.style.animation = `draw 2s ease-in-out ${i * 0.05}s forwards`
        } else {
          // For rect and line that don't have getTotalLength
          const length = 500
          path.style.strokeDasharray = length
          path.style.strokeDashoffset = length
          path.style.animation = `draw 2s ease-in-out ${i * 0.05}s forwards`
        }
      })
    }
  }, [])

  return (
    <svg ref={ref} viewBox="0 0 320 220" fill="none" style={{ width: '100%', height: '210px' }}>
      {/* Horizontal line left */}
      <path d="M0 100 Q40 100 60 100" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" />
      {/* Bubble 1 */}
      <rect x="60" y="40" width="150" height="90" rx="18" stroke="#FF6B00" strokeWidth="2" />
      <line x1="82" y1="72" x2="190" y2="72" stroke="#FF6B00" strokeWidth="2" />
      <line x1="82" y1="92" x2="172" y2="92" stroke="#FF6B00" strokeWidth="2" />
      {/* Connection */}
      <path d="M210 85 Q240 85 240 115 Q240 130 220 130" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" />
      {/* Bubble 2 */}
      <rect x="110" y="120" width="150" height="80" rx="18" stroke="#FF6B00" strokeWidth="2" />
      <line x1="130" y1="150" x2="240" y2="150" stroke="#FF6B00" strokeWidth="2" />
      <line x1="130" y1="170" x2="216" y2="170" stroke="#FF6B00" strokeWidth="2" />
      {/* Horizontal line right */}
      <path d="M260 160 Q290 160 320 160" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
