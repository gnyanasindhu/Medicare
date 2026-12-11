"use client"

import * as React from "react"
import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface RatingProps {
  value: number
  max?: number
  readonly?: boolean
  size?: "sm" | "md" | "lg"
  onChange?: (value: number) => void
  className?: string
}

const Rating = React.forwardRef<HTMLDivElement, RatingProps>(
  ({ value, max = 5, readonly = false, size = "md", onChange, className }, ref) => {
    const [hoverValue, setHoverValue] = React.useState<number | null>(null)

    const handleStarClick = (starValue: number) => {
      if (!readonly && onChange) {
        onChange(starValue)
      }
    }

    const handleStarEnter = (starValue: number) => {
      if (!readonly) {
        setHoverValue(starValue)
      }
    }

    const handleStarLeave = () => {
      if (!readonly) {
        setHoverValue(null)
      }
    }

    const displayValue = hoverValue !== null ? hoverValue : value

    const sizeClasses = {
      sm: "w-4 h-4",
      md: "w-5 h-5", 
      lg: "w-6 h-6"
    }

    return (
      <div
        ref={ref}
        className={cn("flex items-center gap-1", className)}
        onMouseLeave={handleStarLeave}
      >
        {Array.from({ length: max }, (_, i) => i + 1).map((starValue) => (
          <Star
            key={starValue}
            className={cn(
              sizeClasses[size],
              "transition-colors",
              starValue <= displayValue
                ? "fill-yellow-400 text-yellow-400"
                : "fill-transparent text-muted-foreground/30",
              !readonly && "cursor-pointer hover:text-yellow-400 hover:fill-yellow-400"
            )}
            onClick={() => handleStarClick(starValue)}
            onMouseEnter={() => handleStarEnter(starValue)}
          />
        ))}
      </div>
    )
  }
)
Rating.displayName = "Rating"

export { Rating }
