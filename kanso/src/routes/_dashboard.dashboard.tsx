import { API } from '@/api'
import { createFileRoute, redirect,Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_dashboard/dashboard')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <section className="w-full text-copy">
      <h1>eee</h1>
    </section>
  )
}
