"use client"

import { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"

export function ScrollIndicator() {
  const [isVisible, setIsVisible] = useState(true)
  const [isAnimating, setIsAnimating] = useState(true)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setIsVisible(scrollY < 100)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })

    const timer = setTimeout(() => setIsAnimating(true), 500)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      clearTimeout(timer)
    }
  }, [])

  const scrollToNextSection = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    })
  }

  return (
      <button
          onClick={scrollToNextSection}
          className={`fixed bottom-8 left-1/2 z-40 hidden -translate-x-1/2 transition-all duration-500 md:flex ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
          aria-label="Scroll to next section"
      >
        <div className="flex flex-col items-center gap-2">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Scroll
        </span>
          <div
              className={`flex h-12 w-7 items-start justify-center rounded-full border border-border bg-card/40 p-2 backdrop-blur-sm ${
                  isAnimating ? "animate-bounce-slow" : ""
              }`}
          >
            <ChevronDown className="h-4 w-4 text-primary" />
          </div>
        </div>

        <style jsx>{`
          @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(4px); }
          }
          .animate-bounce-slow {
            animation: bounce-slow 2s ease-in-out infinite;
          }
        `}</style>
      </button>
  )
}