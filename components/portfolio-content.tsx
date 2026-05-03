"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { LoginScreen } from "@/components/login-screen"
import { ParallaxSection } from "@/components/parallax-section"
import { ScrollIndicator } from "@/components/scroll-indicator"
import { NavigationDots } from "@/components/navigation-dots"
import { sections } from "@/lib/sections-data"
import { logout } from "@/app/actions/auth"

interface PortfolioContentProps {
    initialAuth: boolean
}

export function PortfolioContent({ initialAuth }: PortfolioContentProps) {
    const [isAuthenticated, setIsAuthenticated] = useState(initialAuth)
    const [showContent, setShowContent] = useState(initialAuth)
    const [isPending, startTransition] = useTransition()
    const router = useRouter()

    const handleLogin = () => {
        setIsAuthenticated(true)
        router.refresh()
        setTimeout(() => setShowContent(true), 100)
    }

    const handleLogout = () => {
        startTransition(async () => {
            await logout()
            setShowContent(false)
            setIsAuthenticated(false)
            router.refresh()
        })
    }

    return (
        <main className="relative min-h-screen bg-background text-foreground">
            {!isAuthenticated && <LoginScreen onLogin={handleLogin} />}

            <div
                className={`transition-opacity duration-700 ${
                    showContent ? "opacity-100" : "opacity-0"
                }`}
            >
                {isAuthenticated && (
                    <div className="fixed right-6 top-6 z-40">
                        <button
                            onClick={handleLogout}
                            disabled={isPending}
                            className="rounded-lg border border-border/60 bg-background/80 px-4 py-2 text-sm text-foreground backdrop-blur-md transition hover:bg-background disabled:opacity-50"
                        >
                            {isPending ? "..." : "Logout"}
                        </button>
                    </div>
                )}

                <ScrollIndicator />
                <NavigationDots />

                {sections.map((section, index) => (
                    <ParallaxSection key={section.id} section={section} index={index} />
                ))}

                <footer className="relative border-t border-border/50 bg-background/40 py-12 backdrop-blur-sm">
                    <div className="mx-auto max-w-7xl px-6 text-center">
                        <p className="text-sm text-muted-foreground">
                            © {new Date().getFullYear()} Portfolio. Alle Rechte vorbehalten.
                        </p>
                    </div>
                </footer>
            </div>
        </main>
    )
}