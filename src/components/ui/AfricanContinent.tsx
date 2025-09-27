"use client"

import type React from "react"
import { useState } from "react"
import { cn } from "../../lib/utils"

const AfricanContinent: React.FC = () => {
  const [hoveredNode, setHoveredNode] = useState<number | null>(null)

  const techNodes = [
    { id: 1, x: "45%", y: "25%", label: "Nigeria" },
    { id: 2, x: "55%", y: "35%", label: "Kenya" },
    { id: 3, x: "35%", y: "45%", label: "Ghana" },
    { id: 4, x: "50%", y: "70%", label: "South Africa" },
    { id: 5, x: "60%", y: "40%", label: "Rwanda" },
    { id: 6, x: "40%", y: "30%", label: "Egypt" },
  ]

  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* African Continent SVG */}
      <svg
        viewBox="0 0 400 500"
        className="w-full h-auto drop-shadow-2xl"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Continent Shape */}
        <path
          d="M200 50 C250 60, 300 80, 320 120 C340 160, 350 200, 340 240 C330 280, 320 320, 310 360 C300 400, 280 440, 250 460 C220 480, 180 480, 150 460 C120 440, 100 400, 90 360 C80 320, 70 280, 80 240 C90 200, 100 160, 120 120 C140 80, 170 60, 200 50 Z"
          fill="url(#continentGradient)"
          stroke="rgba(255, 215, 0, 0.5)"
          strokeWidth="2"
          className="animate-pulse-glow"
        />

        {/* Gradient Definition */}
        <defs>
          <linearGradient id="continentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 215, 0, 0.8)" />
            <stop offset="50%" stopColor="rgba(255, 107, 53, 0.6)" />
            <stop offset="100%" stopColor="rgba(0, 0, 0, 0.8)" />
          </linearGradient>
        </defs>
      </svg>

      {/* Tech Nodes */}
      {techNodes.map((node) => (
        <div
          key={node.id}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
          style={{ left: node.x, top: node.y }}
          onMouseEnter={() => setHoveredNode(node.id)}
          onMouseLeave={() => setHoveredNode(null)}
        >
          <div
            className={cn(
              "w-4 h-4 rounded-full transition-all duration-300",
              hoveredNode === node.id ? "bg-primary scale-150 animate-pulse-glow" : "bg-primary/70 animate-pulse",
            )}
          >
            {/* Ripple Effect */}
            <div className="absolute inset-0 rounded-full bg-primary/30 animate-ping"></div>
          </div>

          {/* Label */}
          {hoveredNode === node.id && (
            <div className="absolute top-6 left-1/2 transform -translate-x-1/2 glass rounded-lg px-3 py-1 whitespace-nowrap">
              <span className="text-sm font-medium text-white">{node.label}</span>
            </div>
          )}
        </div>
      ))}

      {/* Connection Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {techNodes.map((node, index) => {
          const nextNode = techNodes[(index + 1) % techNodes.length]
          return (
            <line
              key={`connection-${node.id}`}
              x1={node.x}
              y1={node.y}
              x2={nextNode.x}
              y2={nextNode.y}
              stroke="rgba(255, 215, 0, 0.3)"
              strokeWidth="1"
              strokeDasharray="5,5"
              className="animate-pulse"
            />
          )
        })}
      </svg>
    </div>
  )
}

export default AfricanContinent
