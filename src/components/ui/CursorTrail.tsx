"use client"

import type React from "react"
import { useEffect, useState } from "react"

interface CursorPosition {
  x: number
  y: number
}

const CursorTrail: React.FC = () => {
  const [cursorPosition, setCursorPosition] = useState<CursorPosition>({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY })
      setIsVisible(true)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  if (!isVisible) return null

  return (
    <div
      className="fixed pointer-events-none z-50 mix-blend-difference"
      style={{
        left: cursorPosition.x - 10,
        top: cursorPosition.y - 10,
        transition: "all 0.1s ease-out",
      }}
    >
      <div className="w-5 h-5 bg-primary rounded-full opacity-60 animate-pulse"></div>
    </div>
  )
}

export default CursorTrail
