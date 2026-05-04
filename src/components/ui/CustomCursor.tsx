// src/components/ui/CustomCursor.tsx
'use client'

import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function CustomCursor() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springX = useSpring(cursorX, { stiffness: 500, damping: 30 })
  const springY = useSpring(cursorY, { stiffness: 500, damping: 30 })
  const ringX = useSpring(cursorX, { stiffness: 150, damping: 20 })
  const ringY = useSpring(cursorY, { stiffness: 150, damping: 20 })
  const isVisible = useRef(false)

  useEffect(() => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
    if (isMobile) return

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 6)
      cursorY.set(e.clientY - 6)
      ringX.set(e.clientX - 20)
      ringY.set(e.clientY - 20)
      if (!isVisible.current) isVisible.current = true
    }

    window.addEventListener('mousemove', moveCursor)
    return () => window.removeEventListener('mousemove', moveCursor)
  }, [cursorX, cursorY, ringX, ringY])

  return (
    <>
      <motion.div
        className="custom-cursor hidden lg:block"
        style={{ x: springX, y: springY }}
      />
      <motion.div
        className="custom-cursor-ring hidden lg:block"
        style={{ x: ringX, y: ringY }}
      />
    </>
  )
}
