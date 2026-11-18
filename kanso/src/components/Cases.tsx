import LayoutComponents from "./LayoutComponents";
import { useState } from "react";
import { motion,AnimatePresence } from "motion/react";
import {ChartColumnBig, ChevronRight, MessageSquareShare, MousePointer2, Repeat2} from 'lucide-react'
const useCases = [
  {
    id: 1,
    icon: <Repeat2 className="text-primary" size={20}/>,
    title: "Recurring tasks",
    description: "The reports, updates, and check-ins your team does on repeat now happen automatically — on schedule, every time, without anyone lifting a finger.",
    image: "https://framerusercontent.com/images/gGHkSTfi9EE0JCyl1GqMWyhWjjw.png?scale-down-to=512&width=1531&height=1089",
  },
  {
    id: 2,
    icon: <MousePointer2 className="text-primary" size={20}/>,
    title: "Lead routing",
    description: "New leads get enriched, scored, and sent to the right rep the moment they arrive — so nothing sits waiting and no opportunity ever slips through the cracks.",
    image: "https://framerusercontent.com/images/ZdbKfiKUHNsEj58WfrEd4v7O4M.png?scale-down-to=512&width=1531&height=1089",
  },
  {
    id: 3,
    icon: <MessageSquareShare className="text-primary" size={20}/>,
    title: "Ticket triage",
    description: "Incoming tickets get sorted, prioritized, and routed before anyone touches them — so your team starts every day with a clean, organized queue.",
    image: "https://framerusercontent.com/images/dMMIpvTBZYg5OTSRDFF6Jjyttw.png?scale-down-to=512&width=1531&height=1089",
  },
  {
    id: 4,
    icon: <ChartColumnBig className="text-primary"  size={20}/>,
    title: "Live reporting",
    description: "Daily and weekly reports build and deliver themselves straight to your inbox — no spreadsheets to update, no numbers to copy, no Monday scramble.",
    image: "https://framerusercontent.com/images/Q6yMkkxQ2S0fq4gCsU0ROwVsHo.png?scale-down-to=512&width=1531&height=1089",
  },
  
];

const Cases = () => {

    const [chooseCase,setChooseCase]=useState('Recurring tasks')

    return ( 
        <LayoutComponents>
           <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-8 flex items-center gap-2.5"
        >
          <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)]" />
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
            Use Cases
          </p>
        </motion.div>
            <div className="space-y-0.5">
                <h2 className="text-5xl font-base tracking-tight">One platform.</h2>
                <h2 className="text-5xl text-copy-lighter tracking-tight font-base">Every team it touches</h2>
            </div>
            <div className="container mt-8 grid h-[455px] w-full grid-cols-2 overflow-hidden rounded-xl border border-border bg-foreground">
              <div className="flex flex-col">
                {useCases.map((items) => (
                  <motion.button
                    type="button"
                    onClick={() => setChooseCase(items.title)}
                    key={items.id}
                    layout="position"
                    aria-expanded={chooseCase === items.title}
                    className="flex flex-1 cursor-pointer items-center border-b border-r border-border/60 p-6 text-left last:border-b-0"
                  >
                    <div className="w-full">
                        <div className="flex w-full items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="rounded-lg border border-border bg-foreground/70 p-1.5">{items.icon}</span>
                        <h3 className="text-xl font-normal">{items.title}</h3>
                      </div>
                      <motion.span
                      initial={{rotate:0}}
                      animate={{rotate:chooseCase === items.title ? 90 :0}}
                      transition={{duration:0.3,ease:'easeOut'}}
                      ><ChevronRight /></motion.span>
                        </div>
                        <AnimatePresence initial={false}>
                          {chooseCase === items.title && (
                            <motion.div
                              layout
                              initial={{ opacity: 0, height: 0, y: -10 }}
                              animate={{ opacity: 1, height: 'auto', y: 0 }}
                              exit={{ opacity: 0, height: 0, y: -10 }}
                              transition={{ duration: 0.25, ease: 'easeOut' }}
                              className="content mt-1 overflow-hidden text-sm text-copy-lighter"
                            >
                              {items.description}
                            </motion.div>
                          )}
                        </AnimatePresence>
                    </div>
                  </motion.button>
                ))}
              </div>
              <div className=" relative overflow-hidden">
                <motion.div
                initial={{opacity:0.7}}
                animate={{opacity:[0.7,0.55,0.7]}}
                transition={{duration:5,ease:'easeOut',repeat:Infinity}}
                className="absolute w-full h-full inset-0 choose "></motion.div>
                <AnimatePresence mode="wait">
                  {useCases
                    .filter((items) => items.title === chooseCase)
                    .map((items) => (
                      <motion.img
                        key={items.id}
                        src={items.image}
                        className="absolute translate-x-[20%] translate-y-[13%] inset-0 z-[100] scale-100 rounded-lg aspect-auto object-cover"
                        alt=""
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      />
                    ))}
                </AnimatePresence>
              </div>
            </div>
        </LayoutComponents>
     );
}
 
export default Cases;