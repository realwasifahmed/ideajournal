import { Outlet } from 'react-router-dom'
import { Lightbulb } from 'lucide-react'

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-[420px]">
        {/* Brand */}
        <div className="mb-8 flex items-center justify-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand text-white">
            <Lightbulb className="h-5 w-5" />
          </div>
          <span className="text-xl font-semibold tracking-tight text-text-primary">
            Idea Journal
          </span>
        </div>

        {/* Card */}
        <div className="rounded-md border border-border bg-surface p-8 shadow-md">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
