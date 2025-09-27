import type React from "react"
import { cn } from "../../lib/utils"

interface CardProps {
  children: React.ReactNode
  className?: string
  variant?: "default" | "glass" | "gradient"
}

const Card: React.FC<CardProps> = ({ children, className, variant = "default" }) => {
  const variants = {
    default: "bg-card text-card-foreground border border-border shadow-lg",
    glass: "glass text-foreground shadow-xl",
    gradient: "gradient-primary text-secondary shadow-xl",
  }

  return <div className={cn("rounded-2xl p-6", variants[variant], className)}>{children}</div>
}

export default Card
