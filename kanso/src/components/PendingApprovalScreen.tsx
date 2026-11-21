import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, CalendarClock, CheckCircle2 } from "lucide-react";

const PendingApprovalScreen = ({text,session}:any) => {
    const companyInfo = session?.membership
const navigate = useNavigate()
function goBack() {
    navigate({to:'/login'})
}
   return (
    <section className="flex min-h-screen w-full items-center justify-center bg-background px-4 py-12">
      <div className="relative w-full max-w-md rounded-2xl border border-border/60 bg-foreground p-8 text-center shadow-lg">
        {/* Icon Badge */}
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary ring-8 ring-primary/5">
          <CalendarClock className="h-8 w-8" strokeWidth={2} />
        </div>

        {/* Status Pill */}
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-600 dark:text-amber-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
          Pending Approval
        </div>

        {/* Heading & Description */}
        <h1 className="text-2xl font-semibold tracking-tight text-copy sm:text-3xl">
          Request Sent {companyInfo.companyName ? `to ${companyInfo.companyName}` : "to the Company"}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-copy-light sm:text-base">
          {text}
        </p>

        {/* Subtle Metadata Footer */}
        <div className="mt-6 flex flex-col items-center gap-2 border-t border-border/50 pt-5 text-xs text-copy-lighter">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
            <span>Submitted successfully</span>
            {companyInfo.status && <span>• {companyInfo.status}</span>}
          </div>

          
            <button
              type="button"
              onClick={goBack}
              className="rounded-full flex items-center gap-2 cursor-pointer border border-copy/30 px-6 py-3 text-sm font-medium text-copy transition-colors hover:border-copy mt-3"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to dashboard
            </button>
    
        </div>
      </div>
    </section>
  );
}
 
export default PendingApprovalScreen;