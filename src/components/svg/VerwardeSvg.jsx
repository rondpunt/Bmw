import { useEffect, useRef } from 'react'

export default function VerwardeSvg() {
  const ref = useRef(null)

  useEffect(() => {
    if (ref.current) {
      const paths = ref.current.querySelectorAll('path')
      paths.forEach((path, i) => {
        try {
          const len = path.getTotalLength()
          path.style.strokeDasharray = len
          path.style.strokeDashoffset = len
          path.style.animation = `draw 2s ease-in-out ${i * 0.1}s forwards`
        } catch (e) {
          path.style.strokeDasharray = 2000
          path.style.strokeDashoffset = 2000
          path.style.animation = `draw 2s ease-in-out ${i * 0.1}s forwards`
        }
      })
    }
  }, [])

  return (
    <svg ref={ref} viewBox="0 0 320 200" fill="none" style={{ width: '100%', height: '200px' }}>
      <path
        d="M10 100 C30 60 60 160 90 80
           C115 15 140 140 160 100
           C180 60 190 130 210 80
           C230 30 255 140 270 90
           C285 50 300 110 310 100"
        stroke="#FF6B00"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M10 100 C-10 80 0 50 20 60 C40 70 30 110 10 100"
        stroke="#FF6B00"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M270 90 C290 70 310 80 305 100 C300 120 275 115 270 90"
        stroke="#FF6B00"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}
