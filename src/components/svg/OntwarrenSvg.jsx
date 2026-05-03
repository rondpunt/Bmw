import { useEffect, useRef } from 'react'

export default function OntwarrenSvg() {
  const ref = useRef(null)

  useEffect(() => {
    if (ref.current) {
      const paths = ref.current.querySelectorAll('path')
      paths.forEach((path, i) => {
        try {
          const len = path.getTotalLength()
          path.style.strokeDasharray = len
          path.style.strokeDashoffset = len
          path.style.animation = `draw 2s ease-in-out ${i * 0.2}s forwards`
        } catch (e) {
          path.style.strokeDasharray = 1500
          path.style.strokeDashoffset = 1500
          path.style.animation = `draw 2s ease-in-out ${i * 0.2}s forwards`
        }
      })
    }
  }, [])

  return (
    <svg ref={ref} viewBox="0 0 320 180" fill="none" style={{ width: '100%', height: '180px' }}>
      <path
        d="M10 90 C20 60 40 120 60 90
           C70 75 65 55 80 65
           C95 75 85 105 70 100
           C55 95 60 70 75 80"
        stroke="#FF6B00"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M90 90 C130 60 170 120 210 80
           C240 55 270 90 310 90"
        stroke="#FF6B00"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}
