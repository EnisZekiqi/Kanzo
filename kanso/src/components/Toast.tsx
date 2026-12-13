import { useToast } from "@/utils/useToast";
import { Check, ExclamationMark, X } from "lucide-react";
import { motion,AnimatePresence } from "motion/react";

const Toast = () => {

    const copy={
        success:{title:'Success',bg:'text-success ',bgicon:'bg-success', icon:<Check className="text-success-content" size={15}/>},
        error:{title:'Error',bg:'text-error',bgicon:'bg-error', icon:<ExclamationMark className="text-error-content" size={15}/>}
    }

    const {open,kind,message,hideToast}=useToast()

    if (!open || !kind) {
        return null
    }

    setTimeout(() => {
        hideToast()
    }, 2500);

    const toastStyle = copy[kind]

    return ( 
        <AnimatePresence mode="wait" >
        <motion.div
      key={message} // Re-animates smoothly if a new toast replaces an active one
      role="status"
      aria-live="polite"
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.96 }}
      transition={{
        type: 'spring',
        stiffness: 420,
        damping: 30,
      }}
      className="fixed bottom-5 right-5 z-[5000] w-[340px] max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-2xl border border-border bg-foreground p-4 shadow-xl shadow-black/10 backdrop-blur-md"
    >
      <div className="flex items-start gap-3">
        {/* Icon Badge */}
        <span
          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${toastStyle.bgicon}`}
        >
          {toastStyle.icon}
        </span>

        {/* Text Content */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate text-sm font-semibold leading-5 text-copy">
              {toastStyle.title}
            </h3>

            <button
              type="button"
              onClick={hideToast}
              aria-label="Close notification"
              className="-mr-1 -mt-1 rounded-lg p-1 text-copy-light transition-colors hover:bg-border/40 hover:text-copy"
            >
              <X size={16} />
            </button>
          </div>

          <p className="mt-1 text-xs leading-relaxed text-copy-light">
            {message}
          </p>
        </div>
      </div>

      {/* Subtle Auto-Dismiss Progress Bar (matches your auto-close timer, e.g. 4s) */}
      <motion.div
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: 2.5, ease: 'linear' }}
        className={`absolute bottom-0 left-0 right-0 h-[2.5px] origin-left opacity-75 ${toastStyle.bgicon}`}
      />
    </motion.div>
        </AnimatePresence>
     );
}
 
export default Toast;