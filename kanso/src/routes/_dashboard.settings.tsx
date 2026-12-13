import { API } from '@/api'
import type { EditCompany, EditUser } from '@/api/settings'
import type { RegisterUser } from '@/api/users'
import Toast from '@/components/Toast'
import { editCompanySchema } from '@/schema/company'
import { editUserSchema, registerSchema } from '@/schema/users'
import { useToast } from '@/utils/useToast'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createFileRoute, useNavigate, useRouter } from '@tanstack/react-router'
import { BadgeCheck, Building2, CalendarDays, CheckCircle2, ChevronRight, Copy, Globe2, ImageIcon, Loader2, LockKeyhole, Mail, ShieldCheck, UserRound } from 'lucide-react'
import { AnimatePresence,motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import type { z } from 'zod'

export const Route = createFileRoute('/_dashboard/settings')({
  component: RouteComponent,
})

function RouteComponent() {

    const { session } = Route.useRouteContext()
    const { data: currentSession } = useQuery<typeof session>({
      queryKey: ['auth-session'],
      queryFn: () => API.auth.getSession() as Promise<typeof session>,
      initialData: session,
    })

    const role = currentSession.membership.role
     const isOwner = role === 'OWNER'
    const information = currentSession.membership
    const [openSettings,setOpenSettings]=useState(false)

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
      <motion.section
      initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
     transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="flex h-full flex-col gap-8 overflow-y-auto pb-8">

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

          <motion.div layout className="overflow-hidden">
            <button
              type="button"
              onClick={() => setOpenSettings((current) => !current)}
              aria-expanded={openSettings}
              aria-controls="authentication-settings"
              className="w-full rounded-lg text-left transition-colors duration-200 hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            >
              <SecurityItem
                icon={<LockKeyhole className="size-4" />}
                title="Authentication"
                description="Manage your password and authentication settings."
              />
            </button>

            <AnimatePresence initial={false}>
              {openSettings && (
                <motion.div
                  id="authentication-settings"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <div
                    className={`grid w-full border-t border-border ${
                      isOwner ? 'gap-6 grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
                    } px-0 pb-5 sm:px-4`}
                  >
                    <EditUser user={information} />
                    {isOwner && <EditCompany company={information} />}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
      <Toast/>
    </motion.section>
  )
}

function EditUser({
  user,
}: {
  user: {
    firstName?: string | null
    lastName?: string | null
  }
}) {

const EditForm = useForm<EditUser>({
  resolver: zodResolver(editUserSchema),
  mode: "onBlur",
   criteriaMode: "all", 
    defaultValues: {
      firstName: user?.firstName ?? undefined,
      lastName: user?.lastName ?? undefined,
    },
});

useEffect(() => {
  EditForm.reset({
    firstName: user.firstName ?? '',
    lastName: user.lastName ?? '',
  })
}, [user.firstName, user.lastName, EditForm.reset])

 const {showToast}=useToast()
const queryClient = useQueryClient()
const navigate = useNavigate()
const router = useRouter()

 const firstName = EditForm.watch('firstName')
  const lastName = EditForm.watch('lastName')
  const currentPassword = EditForm.watch('currentPassword')
  const newPassword = EditForm.watch('newPassword')

  const mutationEdit =useMutation({
    mutationFn: async (user: EditUser) => {
      const response = await API.settings.editUser(user)
      return response
    },
     onSuccess:async(_data, submittedUser)=>{
      showToast({
         kind:'success',
        message:'Account updated successfully!'
      })
      await queryClient.invalidateQueries({
        queryKey: ['auth-session'],
      })
      await router.invalidate()
       if (submittedUser.currentPassword && submittedUser.newPassword) {
         await API.users.logOutUser()
         setTimeout(() => {
          navigate({to:'/login'})
         }, 3000);
      }
    },
    onError: (error) => {
     showToast({
      kind: 'error',
      message: error instanceof Error
        ? error.message
        : 'Unable to submit changes',
    })
    },
  })


  const namesChanged =
    firstName !== (user.firstName ?? '') ||
    lastName !== (user.lastName ?? '')
  const hasCurrentPassword = Boolean(currentPassword?.trim())
  const hasNewPassword = Boolean(newPassword?.trim())
  const hasPasswordChange = hasCurrentPassword && hasNewPassword
  const hasIncompletePasswordChange =
    (hasCurrentPassword || hasNewPassword) && !hasPasswordChange

  const disableButton = mutationEdit.isPending ||
    hasIncompletePasswordChange ||
    (!namesChanged && !hasPasswordChange)

  return(
   <form
  onSubmit={EditForm.handleSubmit((user) => mutationEdit.mutate(user))}
  className="mt-4 flex w-full flex-col bg-background gap-5 rounded-3xl border border-border bg-surface p-4 sm:p-6"
>
  <div className="flex flex-col gap-1">
    <h3 className="text-xl font-semibold text-copy">Edit User</h3>
    <p className="text-sm text-copy/70">
      Update your name or password. Saved changes apply immediately, and you will need to wait{" "}
      <span className="font-medium text-copy">1 week (7 days)</span> before changing these settings again.
    </p>
  </div>  

  <div className="flex w-full flex-col gap-4 lg:flex-row lg:items-start">
    <div className="flex w-full flex-1 flex-col gap-2">
      <label htmlFor="edit-firstName" className="text-sm font-medium text-copy">
        First Name
      </label>
      <input
        {...EditForm.register("firstName")}
        id="edit-firstName"
        placeholder="First name"
        autoComplete="given-name"
        type="text"
        className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition placeholder:text-copy/40 focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60"
      />
      {EditForm.formState.errors.firstName && (
        <p className="text-xs text-error">{EditForm.formState.errors.firstName.message}</p>
      )}
    </div>

    <div className="flex w-full flex-1 flex-col gap-2">
      <label htmlFor="edit-lastName" className="text-sm font-medium text-copy">
        Last Name
      </label>
      <input
        {...EditForm.register("lastName")}
        id="edit-lastName"
        placeholder="Last name"
        autoComplete="family-name"
        type="text"
        className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition placeholder:text-copy/40 focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60"
      />
      {EditForm.formState.errors.lastName && (
        <p className="text-xs text-error">{EditForm.formState.errors.lastName.message}</p>
      )}
    </div>
  </div>

  <div className="flex w-full flex-col gap-4 lg:flex-row lg:items-start">
    <div className="flex w-full flex-1 flex-col gap-2">
      <label htmlFor="edit-currentPassword" className="text-sm font-medium text-copy">
        Current Password
      </label>
      <input
        {...EditForm.register("currentPassword")}
        id="edit-currentPassword"
        placeholder="Enter current password"
        autoComplete="current-password"
        type="password"
        className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition placeholder:text-copy/40 focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60"
      />
      {EditForm.formState.errors.currentPassword && (
        <p className="text-xs text-error">{EditForm.formState.errors.currentPassword.message}</p>
      )}
    </div>

    <div className="flex w-full flex-1 flex-col gap-2">
      <label htmlFor="edit-newPassword" className="text-sm font-medium text-copy">
        New Password
      </label>
      <input
        {...EditForm.register("newPassword")}
        id="edit-newPassword"
        placeholder="Enter new password"
        autoComplete="new-password"
        type="password"
        className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition placeholder:text-copy/40 focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60"
      />
      {EditForm.formState.errors.newPassword && (
        <p className="text-xs text-error">{EditForm.formState.errors.newPassword.message}</p>
      )}
    </div>
  </div>

  <div className="flex flex-col gap-2 pt-1">
    <button
      disabled={disableButton || mutationEdit.isPending }
      type="submit"
      className="inline-flex w-full items-center cursor-pointer justify-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-primary-content transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {mutationEdit.isPending ? (
        <>
          <Loader2 className="animate-spin" size={18} />
          
        </>
      ) : (
        "Edit Profile"
      )}
    </button>
    <p className="text-center text-xs text-copy/60">
      Once saved, a 1-week cooldown starts before another profile update is allowed.
    </p>
  </div>
</form>
  )
}

function EditCompany({
  company,
}: {
  company: {
    companySlug?: string | null
    domain?: string | null
    description?: string | null
    logoUrl?: string | null
  }
}) {
  const CompanyForm = useForm<EditCompany>({
    resolver: zodResolver(editCompanySchema),
    mode: 'onBlur',
    criteriaMode: 'all',
    defaultValues: {
      slug: company.companySlug ?? '',
      domain: company.domain ?? '',
      description: company.description ?? '',
      logoUrl: company.logoUrl ?? '',
    },
  })

  useEffect(() => {
    CompanyForm.reset({
      slug: company.companySlug ?? '',
      domain: company.domain ?? '',
      description: company.description ?? '',
      logoUrl: company.logoUrl ?? '',
    })
  }, [company.companySlug, company.domain, company.description, company.logoUrl, CompanyForm.reset])



 const {showToast}=useToast()
const queryClient = useQueryClient()
const router = useRouter()

 const mutationEdit =useMutation({
    mutationFn: async (company: EditCompany) => {
      const response = await API.settingsAdmin.editCompany(company)
      return response
    },
     onSuccess:async()=>{
      showToast({
         kind:'success',
         message:'Company updated successfully!'
      })
      await queryClient.invalidateQueries({
        queryKey: ['auth-session'],
      })
      await router.invalidate()
    },
    onError: (error) => {
     showToast({
      kind: 'error',
      message: error instanceof Error
        ? error.message
        : 'Unable to submit changes',
    })
    },
  })
  const logoUrl = CompanyForm.watch('logoUrl')

  return(
    <form
  onSubmit={CompanyForm.handleSubmit((user) => mutationEdit.mutate(user))}
  className="mt-4 flex w-full flex-col bg-background gap-5 rounded-3xl border border-border bg-surface p-5 sm:p-6"
>
  <div className="flex flex-col gap-1">
    <h3 className="text-xl font-semibold text-copy">Edit Company</h3>
    <p className="text-sm text-copy/70">
      Keep your workspace identity and public company details up to date.
    </p>
  </div>  

  <div className="flex w-full flex-col gap-4 lg:flex-row lg:items-start">
    <div className="flex w-full flex-1 flex-col gap-2">
      <label htmlFor="edit-company-slug" className="text-sm font-medium text-copy">
        Company slug
      </label>
      <input
        {...CompanyForm.register('slug', { setValueAs: (value) => value === '' ? undefined : value })}
        id="edit-company-slug"
        placeholder="your-company"
        autoComplete="off"
        type="text"
        className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition placeholder:text-copy/40 focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60"
      />
      {CompanyForm.formState.errors.slug && (
        <p className="text-xs text-error">{CompanyForm.formState.errors.slug.message}</p>
      )}
    </div>

    <div className="flex w-full flex-1 flex-col gap-2">
      <label htmlFor="edit-company-domain" className="text-sm font-medium text-copy">
        Domain
      </label>
      <input
        {...CompanyForm.register('domain', { setValueAs: (value) => value === '' ? undefined : value })}
        id="edit-company-domain"
        placeholder="example.com"
        autoComplete="url"
        type="text"
        className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition placeholder:text-copy/40 focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60"
      />
      {CompanyForm.formState.errors.domain && (
        <p className="text-xs text-error">{CompanyForm.formState.errors.domain.message}</p>
      )}
    </div>
  </div>

  <div className="flex w-full flex-col gap-4 lg:flex-row lg:items-start">
    <div className="flex w-full flex-1 flex-col gap-2">
      <label htmlFor="edit-company-description" className="text-sm font-medium text-copy">
        Description
      </label>
      <textarea
        {...CompanyForm.register('description')}
        id="edit-company-description"
        placeholder="Write what the company does"
        rows={3}
        className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition placeholder:text-copy/40 focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60"
      />
      {CompanyForm.formState.errors.description && (
        <p className="text-xs text-error">{CompanyForm.formState.errors.description.message}</p>
      )}
    </div>

    <div className="flex w-full flex-1 flex-col gap-2">
      <label htmlFor="edit-company-logo" className="text-sm font-medium text-copy">
        Logo URL
      </label>
      <input
        {...CompanyForm.register('logoUrl', { setValueAs: (value) => value === '' ? undefined : value })}
        id="edit-company-logo"
        placeholder="https://example.com/logo.png"
        autoComplete="url"
        type="url"
        className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition placeholder:text-copy/40 focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60"
      />
      {CompanyForm.formState.errors.logoUrl && (
        <p className="text-xs text-error">{CompanyForm.formState.errors.logoUrl.message}</p>
      )}
    </div>
  </div>

  <div className="flex items-center gap-3 rounded-2xl border border-border bg-background p-3">
    <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-surface">
      {logoUrl ? (
        <img src={logoUrl} alt="Company logo preview" className="size-full object-cover" />
      ) : (
        <ImageIcon className="size-5 text-copy-light" />
      )}
    </div>
    <div className="min-w-0">
      <p className="flex items-center gap-1.5 text-sm font-medium text-copy">
        <Globe2 className="size-3.5 text-copy-light" />
        Company profile
      </p>
      <p className="text-xs text-copy-light">This information is shown across your workspace.</p>
    </div>
  </div>

  <div className="flex flex-col gap-2 pt-1">
    <button
      disabled={mutationEdit.isPending || !CompanyForm.formState.isDirty}
      type="submit"
      className="inline-flex w-full items-center cursor-pointer justify-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-primary-content transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {mutationEdit.isPending ? (
        <>
          <Loader2 className="animate-spin" size={18} />
          
        </>
      ) : (
        "Edit Company"
      )}
    </button>
    <p className="text-center text-xs text-copy/60">Save only becomes available when company details change.</p>
  </div>
</form>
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
