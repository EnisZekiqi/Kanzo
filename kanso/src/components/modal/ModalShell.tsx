import { X } from 'lucide-react'
import { motion } from 'motion/react'
import type { ReactNode } from 'react'

type ModalShellProps = {
  title: string
  description?: string
  onClose: () => void
  children: ReactNode
  maxWidth?: string
}

export default function ModalShell({
  title,
  description,
  onClose,
  children,
  maxWidth = 'max-w-xl',
}: ModalShellProps) {
  return (
    <>
      <motion.button
        type="button"
        aria-label="Close modal"
        className="fixed inset-0 z-[1000] cursor-default bg-background/40 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className={`fixed left-1/2 top-1/2 z-[1001] flex max-h-[100vh] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-y-auto rounded-3xl border border-border bg-foreground p-6  sm:p-8 ${maxWidth}`}
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 id="modal-title" className="text-2xl font-semibold tracking-tight text-copy">
              {title}
            </h2>
            {description && (
              <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-copy-light">
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-full p-2 text-copy-lighter transition hover:bg-background hover:text-copy focus:outline-none focus:ring-4 focus:ring-primary/20"
          >
            <X size={18} />
          </button>
        </div>

        {children}
      </motion.div>
    </>
  )
}
