"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { ChevronDown, Zap, Globe, Users } from "lucide-react"
import Button from "../ui/Button"
import AfricanContinent from "../ui/AfricanContinent"
import ScrollAnimation from "../ui/ScrollAnimations"
import ParallaxSection from "../ui/ParallaxSection"

const Hero: React.FC = () => {
  const [currentText, setCurrentText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)
  const fullText = "Raising youths with purpose to redefine Africa's tech future."

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setCurrentText((prev) => prev + fullText[currentIndex])
        setCurrentIndex((prev) => prev + 1)
      }, 50)
      return () => clearTimeout(timeout)
    }
  }, [currentIndex, fullText])

  const scrollToNext = () => {
    const nextSection = document.getElementById("about")
    nextSection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Advanced Animated Background Elements */}
      <ParallaxSection speed={0.3} className="absolute inset-0">
        {/* Morphing Shapes */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full animate-morphing glass-advanced"></div>
        <div
          className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full animate-liquid-motion glass-advanced"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full animate-wave glass-advanced"
          style={{ animationDelay: "2s" }}
        ></div>
        
        {/* Particle System */}
        <div className="particle absolute top-1/4 left-1/3" style={{ animationDelay: "0s" }}></div>
        <div className="particle absolute top-3/4 right-1/4" style={{ animationDelay: "1s" }}></div>
        <div className="particle absolute top-1/2 left-1/2" style={{ animationDelay: "2s" }}></div>
        <div className="particle absolute top-1/3 right-1/3" style={{ animationDelay: "3s" }}></div>
        <div className="particle absolute bottom-1/4 left-1/4" style={{ animationDelay: "4s" }}></div>
      </ParallaxSection>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Main Heading with Advanced Effects */}
            <ScrollAnimation animation="fadeInUp">
              <div className="space-y-4">
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-slate-800 leading-none tracking-tight animate-neon-glow">
                  T<span className="gradient-text-advanced">W</span>AP
                </h1>
                <div className="text-lg md:text-xl text-blue-600 font-medium tracking-wider animate-shimmer">TECHIE WITH A PURPOSE</div>
              </div>
            </ScrollAnimation>

            {/* Animated Tagline */}
            <ScrollAnimation animation="fadeInUp" delay={200}>
              <div className="h-20 flex items-center">
                <p className="text-xl md:text-2xl text-slate-700 text-balance leading-relaxed">
                  {currentText}
                  <span className="animate-pulse text-blue-600">|</span>
                </p>
              </div>
            </ScrollAnimation>

            {/* Stats Row - African Youth Statistics */}
            <ScrollAnimation animation="fadeInUp" delay={400}>
              <div className="flex justify-center lg:justify-start space-x-8 text-center">
                <div className="glass-advanced rounded-xl p-4 hover-lift-advanced card-3d transform-3d">
                  <div className="text-2xl font-bold text-blue-600 animate-neon-glow">60%</div>
                  <div className="text-sm text-slate-600">Youth Unemployment</div>
                </div>
                <div className="glass-advanced rounded-xl p-4 hover-lift-advanced card-3d transform-3d">
                  <div className="text-2xl font-bold text-blue-600 animate-neon-glow">2M+</div>
                  <div className="text-sm text-slate-600">Brain Drain Annually</div>
                </div>
                <div className="glass-advanced rounded-xl p-4 hover-lift-advanced card-3d transform-3d">
                  <div className="text-2xl font-bold text-blue-600 animate-neon-glow">85%</div>
                  <div className="text-sm text-slate-600">Under-skilled Youth</div>
                </div>
              </div>
            </ScrollAnimation>

            {/* CTA Buttons - TWAP Quick Links */}
            <ScrollAnimation animation="fadeInUp" delay={600}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button variant="primary" size="lg" className="group hover-lift-advanced magnetic animate-holographic">
                  <Users className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                  JOIN US
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="group glass-advanced hover-lift-advanced magnetic"
                >
                  <Globe className="w-5 h-5 mr-2 group-hover:animate-spin" />
                  VOLUNTEER
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="group glass-advanced hover-lift-advanced magnetic"
                >
                  <Users className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                  PARTNER
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="group glass-advanced hover-lift-advanced magnetic"
                >
                  <Globe className="w-5 h-5 mr-2 group-hover:animate-spin" />
                  ROADMAP
                </Button>
              </div>
            </ScrollAnimation>
          </div>

          {/* Right Content - African Continent */}
          <ScrollAnimation animation="fadeInRight" delay={300}>
            <div className="relative">
              <AfricanContinent />

              {/* Floating Tech Icons with Advanced Effects */}
              <div className="absolute top-10 right-10 glass-advanced rounded-full p-3 animate-liquid-motion hover:scale-110 transition-transform duration-300 magnetic">
                <Zap className="w-6 h-6 text-blue-600 animate-neon-glow" />
              </div>
              <div
                className="absolute bottom-20 left-10 glass-advanced rounded-full p-3 animate-wave hover:scale-110 transition-transform duration-300 magnetic"
                style={{ animationDelay: "1s" }}
              >
                <Globe className="w-6 h-6 text-blue-600 animate-neon-glow" />
              </div>
              <div
                className="absolute top-1/2 right-20 glass-advanced rounded-full p-3 animate-morphing hover:scale-110 transition-transform duration-300 magnetic"
                style={{ animationDelay: "2s" }}
              >
                <Users className="w-6 h-6 text-blue-600 animate-neon-glow" />
              </div>
            </div>
          </ScrollAnimation>
        </div>

        {/* Scroll Indicator with Advanced Effects */}
        <ScrollAnimation animation="fadeInUp" delay={800}>
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <button
              onClick={scrollToNext}
              className="flex flex-col items-center space-y-2 text-slate-600 hover:text-blue-600 transition-colors duration-200 group magnetic"
            >
              <span className="text-sm font-medium animate-shimmer">Discover More</span>
              <ChevronDown className="w-6 h-6 animate-bounce group-hover:text-blue-600 group-hover:scale-110 transition-all duration-300 animate-neon-glow" />
            </button>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  )
}

export default Hero
