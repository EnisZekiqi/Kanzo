import { createFileRoute } from '@tanstack/react-router'
import { BadgeCheck, Building2, CalendarDays, CheckCircle2, ChevronRight, Copy, LockKeyhole, Mail, ShieldCheck, UserRound } from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/_dashboard/settings')({
  component: RouteComponent,
})

function RouteComponent() {

    const { session } = Route.useRouteContext()
    const role = session.membership.role
     const isOwner = role === 'OWNER'
    const information = session.membership

 const formatDate = (date: string | Date) =>
    new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(date))

  const copyToClipboard = async (value: string) => {
    await navigator.clipboard.writeText(value)
  }


  return (
      <section className="flex h-full flex-col gap-8 overflow-y-auto pb-8">

      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-4xl font-semibold tracking-tight text-copy">
          Settings
        </h1>

        <p className="max-w-xl text-sm leading-relaxed text-copy-light">
          Manage your account information, workspace details and
          security preferences.
        </p>
      </div>

      {/* Account overview */}
      <div className="rounded-2xl border border-border bg-foreground p-5">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

          <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-background">
            {information.logoUrl ? (
              <img
                src={information.logoUrl}
                alt={information.companyName}
                className="size-full object-cover"
              />
            ) : (
              <UserRound className="size-7 text-copy-light" />
            )}
          </div>

          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-semibold text-copy">
                {information.firstName} {information.lastName}
              </h2>

              {information.emailVerifiedAt && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-600">
                  <BadgeCheck className="size-3.5" />
                  Verified
                </span>
              )}
            </div>

            <p className="text-sm text-copy-light">
              {information.email}
            </p>

            <p className="text-xs text-copy-light">
              {isOwner ? 'Owner of':'Member of'} {information.companyName}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-center">
            <span className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-copy">
              {role}
            </span>
          </div>
        </div>
      </div>

      {/* Information sections */}
      <div className="grid gap-5 lg:grid-cols-2">

        {/* Personal information */}
        <div className="rounded-2xl border border-border bg-foreground p-5">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-background">
              <UserRound className="size-5 text-copy" />
            </div>

            <div>
              <h3 className="font-semibold text-copy">
                Personal information
              </h3>
              <p className="text-xs text-copy-light">
                Your registered account details.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-5">

            <InfoItem
              label="First name"
              value={information.firstName}
            />

            <InfoItem
              label="Last name"
              value={information.lastName}
            />

            <div className="col-span-2">
              <InfoItem
                label="Email address"
                value={information.email}
                icon={<Mail className="size-4" />}
              />
            </div>

            <InfoItem
              label="Account created"
              value={formatDate(information.createdAt)}
              icon={<CalendarDays className="size-4" />}
            />

            <InfoItem
              label="Email verification"
              value={
                information.emailVerifiedAt
                  ? 'Verified'
                  : 'Not verified'
              }
              success={!!information.emailVerifiedAt}
            />
          </div>
        </div>

        {/* Workspace information */}
        <div className="rounded-2xl border border-border bg-foreground p-5">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-background">
              <Building2 className="size-5 text-copy" />
            </div>

            <div>
              <h3 className="font-semibold text-copy">
                Workspace information
              </h3>
              <p className="text-xs text-copy-light">
                Details about your current workspace.
              </p>
            </div>
          </div>

          <div className="mb-5 flex items-center gap-3 rounded-xl bg-surface-secondary/60 p-3">
            <div className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-surface">
              {information.logoUrl ? (
                <img
                  src={information.logoUrl}
                  alt={information.companyName}
                  className="size-full object-cover"
                />
              ) : (
                <Building2 className="size-5 text-copy-light" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-copy">
                {information.companyName}
              </p>
              <p className="truncate text-xs text-copy-light">
                {information.companySlug}
              </p>
            </div>

            <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-600">
              Active
            </span>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-5">
            <InfoItem
              label="Your role"
              value={role}
            />

            <InfoItem
              label="Membership status"
              value={information.status}
              success={information.status === 'ACTIVE'}
            />

            <InfoItem
              label="Joined workspace"
              value={formatDate(information.createdAt)}
              icon={<CalendarDays className="size-4" />}
            />

            <InfoItem
              label="Workspace ID"
              value={`${information.companyId.slice(0, 8)}...`}
              copy={() => copyToClipboard(information.companyId)}
            />

            <div className="col-span-2">
              <InfoItem
                label="Membership ID"
                value={`${information.membershipId.slice(0, 8)}...`}
                copy={() => copyToClipboard(information.membershipId)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Security overview */}
      <div className="rounded-2xl border border-border bg-foreground p-5">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-background">
            <ShieldCheck className="size-5 text-copy" />
          </div>

          <div>
            <h3 className="font-semibold text-copy">
              Account security
            </h3>
            <p className="text-xs text-copy-light">
              Keep your account information protected.
            </p>
          </div>
        </div>

        <div className="divide-y divide-border">

          <SecurityItem
            icon={<Mail className="size-4" />}
            title="Email verification"
            description="Your email address has been verified."
            status={information.emailVerifiedAt ? 'Verified' : 'Pending'}
            success={!!information.emailVerifiedAt}
          />

          <SecurityItem
            icon={<LockKeyhole className="size-4" />}
            title="Authentication"
            description="Manage your password and authentication settings."
          />

        </div>
      </div>
    </section>
  )
}
/* Reusable information item */
function InfoItem({
  label,
  value,
  icon,
  success,
  copy,
}: {
  label: string
  value: string
  icon?: React.ReactNode
  success?: boolean
  copy?: () => void
}) {
  return (
    <div className="min-w-0 space-y-2">
      <p className="text-xs font-medium text-copy-light">
        {label}
      </p>

      <div className="flex min-w-0 items-center gap-2">
        {icon && (
          <span className="shrink-0 text-copy-light">
            {icon}
          </span>
        )}

        <span className="truncate text-sm font-medium text-copy">
          {value}
        </span>

        {success && (
          <CheckCircle2 className="size-4 shrink-0 text-emerald-500" />
        )}

        {copy && (
          <button
            type="button"
            onClick={copy}
            className="shrink-0 text-copy-light transition-colors hover:text-copy"
            aria-label={`Copy ${label}`}
          >
            <Copy className="size-3.5" />
          </button>
        )}
      </div>
    </div>
  )
}

/* Reusable security item */
function SecurityItem({
  icon,
  title,
  description,
  status,
  success,
}: {
  icon: React.ReactNode
  title: string
  description: string
  status?: string
  success?: boolean
}) {
  return (
    <div className="flex items-center gap-3 py-4">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-background text-copy-light">
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-copy">
          {title}
        </p>
        <p className="text-xs text-copy-light">
          {description}
        </p>
      </div>

      {status ? (
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
            success
              ? 'bg-emerald-500/10 text-emerald-600'
              : 'bg-amber-500/10 text-amber-600'
          }`}
        >
          {status}
        </span>
      ) : (
        <ChevronRight className="size-4 shrink-0 text-copy-light" />
      )}
    </div>
  )
}
