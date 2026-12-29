'use client'

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-2xl font-bold text-white">Something went wrong</h1>
      <p className="text-sm text-zinc-400">
        We couldn&apos;t load this page. Please try again.
      </p>
      <button
        type="button"
        onClick={retry}
        className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black"
      >
        Try again
      </button>
    </main>
  )
}
