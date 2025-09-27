"use client"

import type React from "react"
import { useState, useEffect } from "react"

const LoadingSpinner: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer)
          setTimeout(() => setIsLoading(false), 500)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 100)

    return () => clearInterval(timer)
  }, [])

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 z-50 bg-secondary flex items-center justify-center">
      <div className="text-center">
        {/* TWAP Logo Animation */}
        <div className="mb-8">
          <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
            <span className="text-secondary font-bold text-3xl">T</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">TWAP</h1>
          <p className="text-primary text-sm">Loading the future...</p>
        </div>

        {/* Progress Bar */}
        <div className="w-64 h-2 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-primary transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="text-white/60 text-sm mt-2">{Math.round(progress)}%</div>
      </div>
    </div>
  )
}

export default LoadingSpinner
