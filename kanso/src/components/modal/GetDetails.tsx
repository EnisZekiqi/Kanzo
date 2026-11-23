import type { Project } from '@/api/company'
import ModalShell from './ModalShell'

type Member = Project['members'][number]

export default function GetDetails({
  details,
  onClose,
}: {
  details: string | Member[]
  onClose: () => void
}) {
  const isDescription = typeof details === 'string'

  return (
    <ModalShell
      title={isDescription ? 'Project description' : 'Project members'}
      description={isDescription ? 'The full description for this project.' : 'People currently assigned to this project.'}
      onClose={onClose}
      maxWidth={isDescription ? 'max-w-lg' : 'max-w-2xl'}
    >
      {isDescription ? (
        <p className="rounded-2xl border border-border bg-background px-5 py-4 text-sm leading-7 text-copy">
          {details || 'No description added.'}
        </p>
      ) : details.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border px-5 py-8 text-center text-sm text-copy-lighter">
          No members have joined this project yet.
        </p>
      ) : (
        <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-background">
          {details.map((member) => (
            <div key={member.userId} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-copy">
                  {member.firstName || 'Unknown'} {member.lastName || 'member'}
                </p>
                <p className="truncate text-sm text-copy-light">{member.email || 'No email available'}</p>
              </div>
              <span className="shrink-0 text-xs text-copy-lighter">
                Joined {member.joinedAt ? new Date(member.joinedAt).toLocaleDateString() : '—'}
              </span>
            </div>
          ))}
        </div>
      )}
    </ModalShell>
  )
}
