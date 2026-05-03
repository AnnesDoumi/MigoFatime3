"use client"

import {useEffect, useState} from "react"
import {sections} from "@/lib/sections-data"

export function NavigationDots() {
    const [activeIndex, setActiveIndex] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY
            const windowHeight = window.innerHeight
            const currentIndex = Math.round(scrollY / windowHeight)
            setActiveIndex(Math.min(currentIndex, sections.length - 1))
        }

        window.addEventListener("scroll", handleScroll, {passive: true})
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const scrollToSection = (index: number) => {
        window.scrollTo({
            top: index * window.innerHeight,
            behavior: "smooth",
        })
    }

    return (
        <nav className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 md:right-8 md:block">
            <ul className="flex flex-col gap-4">
                {sections.map((section, index) => (
                    <li key={section.id}>
                        <button
                            onClick={() => scrollToSection(index)}
                            className="group relative flex items-center"
                            aria-label={`Go to ${section.title}`}
                        >
              <span
                  className="absolute right-6 whitespace-nowrap rounded-md border border-border bg-card px-2 py-1 text-xs text-muted-foreground opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                {section.title}
              </span>

                            <span
                                className={`block h-2.5 w-2.5 rounded-full border transition-all duration-300 ${
                                    activeIndex === index
                                        ? "scale-125 border-primary bg-primary shadow-[0_0_18px_color-mix(in_oklab,var(--primary)_50%,transparent)]"
                                        : "border-border bg-transparent hover:border-primary/70"
                                }`}
                            />
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    )
}