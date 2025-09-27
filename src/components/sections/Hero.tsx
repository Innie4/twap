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
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-hero">
      {/* Animated Background Elements with Parallax */}
      <ParallaxSection speed={0.3} className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/20 rounded-full animate-float"></div>
        <div
          className="absolute bottom-20 right-10 w-24 h-24 bg-accent/20 rounded-full animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/4 w-16 h-16 bg-primary/10 rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
      </ParallaxSection>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Main Heading */}
            <ScrollAnimation animation="fadeInUp">
              <div className="space-y-4">
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-white leading-none tracking-tight">
                  T<span className="gradient-text">W</span>AP
                </h1>
                <div className="text-lg md:text-xl text-primary font-medium tracking-wider">TECHIE WITH A PURPOSE</div>
              </div>
            </ScrollAnimation>

            {/* Animated Tagline */}
            <ScrollAnimation animation="fadeInUp" delay={200}>
              <div className="h-20 flex items-center">
                <p className="text-xl md:text-2xl text-white/90 text-balance leading-relaxed">
                  {currentText}
                  <span className="animate-pulse">|</span>
                </p>
              </div>
            </ScrollAnimation>

            {/* Stats Row */}
            <ScrollAnimation animation="fadeInUp" delay={400}>
              <div className="flex justify-center lg:justify-start space-x-8 text-center">
                <div className="glass rounded-xl p-4 hover:scale-105 transition-transform duration-300">
                  <div className="text-2xl font-bold text-primary">500+</div>
                  <div className="text-sm text-white/70">Youth Empowered</div>
                </div>
                <div className="glass rounded-xl p-4 hover:scale-105 transition-transform duration-300">
                  <div className="text-2xl font-bold text-primary">15+</div>
                  <div className="text-sm text-white/70">Programs</div>
                </div>
                <div className="glass rounded-xl p-4 hover:scale-105 transition-transform duration-300">
                  <div className="text-2xl font-bold text-primary">8</div>
                  <div className="text-sm text-white/70">Countries</div>
                </div>
              </div>
            </ScrollAnimation>

            {/* CTA Buttons */}
            <ScrollAnimation animation="fadeInUp" delay={600}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button variant="primary" size="lg" className="group hover:scale-105 transition-transform duration-300">
                  <Users className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                  JOIN THE MOVEMENT
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="group bg-transparent hover:scale-105 transition-transform duration-300"
                >
                  <Globe className="w-5 h-5 mr-2 group-hover:animate-spin" />
                  EXPLORE PROGRAMS
                </Button>
              </div>
            </ScrollAnimation>
          </div>

          {/* Right Content - African Continent */}
          <ScrollAnimation animation="fadeInRight" delay={300}>
            <div className="relative">
              <AfricanContinent />

              {/* Floating Tech Icons */}
              <div className="absolute top-10 right-10 glass rounded-full p-3 animate-float hover:scale-110 transition-transform duration-300">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <div
                className="absolute bottom-20 left-10 glass rounded-full p-3 animate-float hover:scale-110 transition-transform duration-300"
                style={{ animationDelay: "1s" }}
              >
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <div
                className="absolute top-1/2 right-20 glass rounded-full p-3 animate-float hover:scale-110 transition-transform duration-300"
                style={{ animationDelay: "2s" }}
              >
                <Users className="w-6 h-6 text-primary" />
              </div>
            </div>
          </ScrollAnimation>
        </div>

        {/* Scroll Indicator */}
        <ScrollAnimation animation="fadeInUp" delay={800}>
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <button
              onClick={scrollToNext}
              className="flex flex-col items-center space-y-2 text-white/70 hover:text-primary transition-colors duration-200 group"
            >
              <span className="text-sm font-medium">Discover More</span>
              <ChevronDown className="w-6 h-6 animate-bounce group-hover:text-primary group-hover:scale-110 transition-all duration-300" />
            </button>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  )
}

export default Hero
