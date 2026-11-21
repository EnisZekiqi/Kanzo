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
        initial={{opacity:0,y:15}}
        animate={{opacity:1,y:0}}
        exit={{opacity:0,y:15}}
        transition={{duration:0.3,ease:'easeOut'}}
        className="fixed bottom-4 right-4 space-y-2 w-[300px] p-2 z-[5000] bg-foreground rounded-2xl border border-border">
         <div className="flex justify-between w-full items-center">
            <div className="flex items-center gap-2">
            <span className={`rounded-full p-0.5 ${toastStyle.bgicon}`}>{toastStyle.icon}</span>
            <h3 className="text-copy text-lg font-medium">{toastStyle.title}</h3>
         </div>
         <button onClick={hideToast} className="text-copy-light hover:text-copy transition-all duration-300"><X size={18}/></button>
         </div>
         <p className="text-copy-light text-sm tracking-tight">{message}</p>
        </motion.div>
        </AnimatePresence>
     );
}
 
export default Toast;