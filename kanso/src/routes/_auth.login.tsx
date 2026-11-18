import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/login')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="flex items-center justify-center py-8 lg:py-0">
      <div className="w-full max-w-md rounded-[2rem] border border-border/70 bg-foreground/60 p-7 shadow-2xl shadow-black/20 backdrop-blur-sm sm:p-10">
        <div className="mb-8">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">Log in</p>
          <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">Welcome back.</h1>
          <p className="mt-3 text-copy-lighter">Enter your details to continue to your workspace.</p>
        </div>

        <div className="space-y-4">
          <div className="h-12 rounded-xl border border-border bg-background/50" />
          <div className="h-12 rounded-xl border border-border bg-background/50" />
          <div className="h-12 rounded-xl bg-primary/80" />
        </div>

        <p className="mt-6 text-center text-sm text-copy-lighter">
          New to the platform?{' '}
          <Link to="/signup" className="text-primary-dark underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  )
}
