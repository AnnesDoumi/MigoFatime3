"use client"

import { useRef, useEffect, useState } from "react"
import type { Section } from "@/lib/sections-data"

interface ParallaxSectionProps {
  section: Section
  index: number
}

export function ParallaxSection({ section, index }: ParallaxSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [parallaxOffset, setParallaxOffset] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        },
        { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect()
        const scrollProgress = -rect.top / window.innerHeight
        setParallaxOffset(scrollProgress * 50)
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const isEven = index % 2 === 0

  return (
      <section
          ref={sectionRef}
          id={section.id}
          className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-transparent"
      >
        <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background: `radial-gradient(ellipse at ${isEven ? "30%" : "70%"} 50%, color-mix(in oklab, var(--primary) 20%, transparent) 0%, transparent 72%)`,
              transform: `translateY(${parallaxOffset * 0.5}px)`,
            }}
        />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center gap-12 px-6 py-20 md:flex-row md:gap-16 lg:gap-24">
          <div
              className={`w-full md:w-1/2 ${isEven ? "md:order-1" : "md:order-2"}`}
              style={{
                transform: `translateY(${parallaxOffset * 0.3}px)`,
              }}
          >
            <div
                className={`overflow-hidden rounded-2xl border border-border/60 bg-card/50 shadow-2xl transition-all duration-1000 ${
                    isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
                }`}
                style={{ transitionDelay: "0.2s" }}
            >
                {section.mediaType === "video" ? (
                    <div className="group relative aspect-video overflow-hidden rounded-2xl bg-card">
                        <video
                            src={section.mediaSrc}
                            poster={section.videoPoster}
                            className="h-full w-full object-cover"
                            controls
                            playsInline
                            preload="metadata"
                        >
                            <source src={section.mediaSrc} type="video/mp4" />
                            Dein Browser unterstützt dieses Video nicht.
                        </video>
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
                    </div>
                ) : (
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-card">
                    <img
                        src={section.mediaSrc}
                        alt={section.mediaAlt || section.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/35 to-transparent" />
                  </div>
              )}
            </div>
          </div>

          <div className={`w-full md:w-1/2 ${isEven ? "md:order-2" : "md:order-1"}`}>
            <div
                className={`transition-all duration-1000 ${
                    isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
                }`}
                style={{ transitionDelay: "0.4s" }}
            >
              {section.subtitle && (
                  <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary/80">
                    {section.subtitle}
                  </p>
              )}
              <h2 className="mb-6 text-balance text-4xl font-light leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
                {section.title}
              </h2>
              <p className="max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground whitespace-pre-line">
                {section.description}
              </p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-1/2 h-px w-1/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-border to-transparent" />
      </section>
  )
}