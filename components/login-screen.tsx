"use client"

import { useState, useTransition } from "react"
import { Lock, Eye, EyeOff, ArrowRight } from "lucide-react"
import { login } from "@/app/actions/auth"
import { Spinner } from "@/components/ui/spinner"

interface LoginScreenProps {
  onLogin: () => void
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isShaking, setIsShaking] = useState(false)
  const [isPending, startTransition] = useTransition()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    startTransition(async () => {
      const result = await login(password)

      if (result.success) {
        setError(null)
        onLogin()
      } else {
        setError(result.error || "Fehler beim Anmelden")
        setIsShaking(true)
        setTimeout(() => setIsShaking(false), 500)
      }
    })
  }

  return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-1/4 top-0 h-[32rem] w-[32rem] rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-accent/30 blur-3xl" />
        </div>

        <div
            className={`relative z-10 w-full max-w-md px-6 transition-transform ${
                isShaking ? "animate-shake" : ""
            }`}
        >
          <div className="rounded-2xl border border-border/70 bg-card/85 p-8 text-card-foreground shadow-2xl backdrop-blur-xl">
            <div className="mb-8 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-border bg-primary/15 text-primary">
                <Lock className="h-7 w-7" />
              </div>
            </div>

            <h1 className="mb-2 text-center text-2xl font-light tracking-wide text-foreground">
              Willkommen
            </h1>
            <p className="mb-8 text-center text-sm text-muted-foreground">
              Gib dein Passwort ein, um fortzufahren
            </p>

            <form onSubmit={handleSubmit}>
              <div className="relative mb-6">
                <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      setError(null)
                    }}
                    placeholder="Passwort"
                    disabled={isPending}
                    autoFocus
                    className={`w-full rounded-lg border bg-background/60 px-4 py-3 pr-12 text-[16px] text-foreground placeholder:text-muted-foreground transition-colors focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${
                        error
                            ? "border-destructive/60 focus:border-destructive"
                            : "border-input focus:border-primary"
                    }`}
                />
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isPending}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground disabled:opacity-50"
                    aria-label={showPassword ? "Passwort verbergen" : "Passwort anzeigen"}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>

              {error && <p className="mb-4 text-center text-sm text-destructive">{error}</p>}

              <button
                  type="submit"
                  disabled={isPending}
                  className="group flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 font-medium text-primary-foreground transition-all hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isPending ? (
                    <Spinner className="h-5 w-5 text-primary-foreground" />
                ) : (
                    <>
                      Weiter
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </>
                )}
              </button>
            </form>
          </div>
        </div>

        <style jsx>{`
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
          }
          .animate-shake {
            animation: shake 0.5s ease-in-out;
          }
        `}</style>
      </div>
  )
}