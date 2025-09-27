"use client"

import type React from "react"
import { useInView } from "react-intersection-observer"

interface ScrollAnimationProps {
  children: React.ReactNode
  animation?: "fadeInUp" | "fadeInLeft" | "fadeInRight" | "scaleIn" | "slideInUp"
  delay?: number
  className?: string
}

const ScrollAnimation: React.FC<ScrollAnimationProps> = ({
  children,
  animation = "fadeInUp",
  delay = 0,
  className = "",
}) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const animations = {
    fadeInUp: inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
    fadeInLeft: inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12",
    fadeInRight: inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12",
    scaleIn: inView ? "opacity-100 scale-100" : "opacity-0 scale-95",
    slideInUp: inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
  }

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${animations[animation]} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default ScrollAnimation
