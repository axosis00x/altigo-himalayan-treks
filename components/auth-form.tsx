"use client"

import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Eye, EyeOff } from "lucide-react"
import { useState, type FormEvent } from "react"

import { FormError, FormField } from "@/components/form-field"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { sanitizeNextPath } from "@/lib/auth/redirect"
import { localePath, resolveLocale } from "@/lib/locale"

const GOOGLE_ERRORS: Record<string, string> = {
  google_not_configured: "Google sign-in isn't available yet. Please use your email and password.",
  google_state: "Google sign-in couldn't be verified. Please try again.",
  google_email: "Your Google account doesn't have a verified email address.",
  google_access_denied: "Google sign-in was cancelled.",
  google_db_config: "Google sign-in worked, but the server database isn't configured.",
  google_db_schema: "Google sign-in worked, but the database migrations haven't been applied.",
}

function googleError(code: string | null) {
  if (!code?.startsWith("google_")) return ""
  return GOOGLE_ERRORS[code] ?? "Google sign-in failed. Please try again."
}

const COPY = {
  "sign-in": {
    title: "Sign in",
    submit: "Sign in",
    pending: "Signing in…",
    failed: "Unable to sign in. Please try again.",
    switchText: "New to Altigo?",
    switchLink: "Create an account",
    switchPath: "/sign-up",
  },
  "sign-up": {
    title: "Create an account",
    submit: "Create account",
    pending: "Creating account…",
    failed: "Unable to create your account. Please try again.",
    switchText: "Already have an account?",
    switchLink: "Sign in",
    switchPath: "/sign-in",
  },
}

export function AuthForm({ mode }: { mode: keyof typeof COPY }) {
  const copy = COPY[mode]
  const isSignUp = mode === "sign-up"
  const router = useRouter()
  const searchParams = useSearchParams()
  const locale = resolveLocale(searchParams.get("lang"))
  const nextPath = sanitizeNextPath(searchParams.get("next"), "/dashboard")
  const nextQuery = `?next=${encodeURIComponent(nextPath)}`

  const [error, setError] = useState(googleError(searchParams.get("error")))
  const [pending, setPending] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const { confirmPassword, ...fields } = Object.fromEntries(new FormData(event.currentTarget))

    if (isSignUp && fields.password !== confirmPassword) {
      setError("The passwords don't match.")
      return
    }

    setError("")
    setPending(true)
    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      })
      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { error?: string } | null
        setError(payload?.error || copy.failed)
        setPending(false)
        return
      }
      // Stay in the pending state until the next page replaces this one.
      router.push(nextPath)
      router.refresh()
    } catch {
      setError(copy.failed)
      setPending(false)
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">{copy.title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {copy.switchText}{" "}
        <Link
          href={localePath(`${copy.switchPath}${nextQuery}`, locale)}
          className="text-foreground underline underline-offset-4 hover:text-brand"
        >
          {copy.switchLink}
        </Link>
      </p>

      <Button asChild variant="outline" size="lg" className="mt-8 w-full">
        <a href={`/api/auth/google${nextQuery}`}>
          <GoogleIcon />
          Continue with Google
        </a>
      </Button>

      <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
        or
      </div>

      <form method="post" onSubmit={handleSubmit} className="space-y-5">
        <FormError>{error}</FormError>
        {isSignUp ? (
          <FormField id="fullName" label="Full name">
            <Input id="fullName" name="fullName" required autoComplete="name" className="h-11" />
          </FormField>
        ) : null}
        <FormField id="email" label="Email">
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="h-11"
          />
        </FormField>
        <PasswordField
          id="password"
          label="Password"
          autoComplete={isSignUp ? "new-password" : "current-password"}
          minLength={isSignUp ? 8 : undefined}
          hint={isSignUp ? "At least 8 characters." : undefined}
        />
        {isSignUp ? (
          <PasswordField
            id="confirmPassword"
            label="Confirm password"
            autoComplete="new-password"
            minLength={8}
          />
        ) : null}
        <Button type="submit" size="lg" disabled={pending} className="w-full">
          {pending ? copy.pending : copy.submit}
        </Button>
      </form>

      <p className="mt-6 text-xs text-muted-foreground">
        By continuing you agree to our{" "}
        <Link href={localePath("/terms-of-service", locale)} className="underline underline-offset-4 hover:text-foreground">
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link href={localePath("/privacy-policy", locale)} className="underline underline-offset-4 hover:text-foreground">
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  )
}

function PasswordField({
  id,
  label,
  hint,
  ...props
}: {
  id: string
  label: string
  hint?: string
  autoComplete: string
  minLength?: number
}) {
  const [visible, setVisible] = useState(false)

  return (
    <FormField id={id} label={label} hint={hint}>
      <div className="relative">
        <Input
          {...props}
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          required
          className="h-11 pr-11"
        />
        <button
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible(!visible)}
          className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-lg text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
    </FormField>
  )
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path
        d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
        fill="currentColor"
      />
    </svg>
  )
}
