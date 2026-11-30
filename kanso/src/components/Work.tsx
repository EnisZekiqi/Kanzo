import LayoutComponents from "./LayoutComponents";
import { motion,useScroll,useTransform,useMotionValueEvent, AnimatePresence } from "motion/react";
import { useRef,useState } from "react";

const workItems = [
  {
    id: "01",
    title: "Discover",
    description: "We find the single idea worth betting on, then set the visual and motion language that will carry it everywhere.",
  },
  {
    id: "02",
    title: "Plan",
    description: "We find the single idea worth betting on, then set the visual and motion language that will carry it everywhere.",
  },
  {
    id: "03",
    title: "Create",
    description: "We engineer the system end to end — identity, interface, motion — precise enough to scale without losing its center.",
  },
  {
    id: "04",
    title: "Deliver",
    description: "We ship, measure, and refine. The work keeps earning its place long after it goes live.",
  },
];

const Work = () => {

    const workRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: workRef,
    });
    const height = useTransform(scrollYProgress, [0,1], ["0px", "150px"]);
  const width = useTransform(scrollYProgress, [0,1], ["0px", "320px"]);
    const [activeIndex, setActiveIndex] = useState(0);
      useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const nextIndex = Math.min(
            workItems.length - 1,
            Math.round(latest * (workItems.length - 1))
        );

        setActiveIndex((currentIndex) =>
            currentIndex === nextIndex ? currentIndex : nextIndex
        );
        });
   
    const activeItem = workItems[activeIndex];

    return ( 
       <LayoutComponents>
  <section ref={workRef} className="relative h-[150vh] mx-auto ">
    
    {/* Sticky container that locks in lower down, matching your page padding */}
    <div className="sticky top-1 h-[calc(80vh-1rem)] flex flex-col justify-center">
      
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mb-8 flex items-center gap-2.5"
      >
        <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)]" />
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
          How We Work
        </p>
      </motion.div>

      {/* Main Content Area */}
      <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between md:gap-20">
        
        {/* Left Side: Step list & progress indicator */}
        <div className="flex flex-col md:flex-row items-start gap-6">
          <div className="relative w-[320px] sm:w-[350px] h-0.5 md:h-38 md:w-0.5 bg-border">
            <motion.div
              style={{ height }}
              className="hidden md:block absolute left-0 top-0 w-0.5 origin-top bg-primary"
            />
             <motion.div
              style={{ width }}
              className="block md:hidden absolute left-0 top-0 h-0.5 origin-top bg-primary"
            />
          </div>

          <div className="flex flex-row w-full md:flex-col items-center md:items-start justify-start gap-5 mt-2">
            {workItems.map((item) => (
              <div
                key={item.id}
                className={`flex items-center gap-3 transition-colors duration-300 cursor-pointer ${
                  activeItem.id === item.id
                    ? "text-copy font-medium"
                    : "text-copy-lighter hover:text-copy"
                }`}
              >
                <span className="text-xs sm:text-sm">{item.id}</span>
                <span className="text-xs sm:text-sm md:text-base">{item.title}</span>
              </div>
            ))}
          </div>
        </div>
       
        {/* Right Side: Active Item Content Card */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative overflow-hidden flex flex-1 flex-col items-start gap-5 p-8  rounded-2xl bg-foreground border border-border/40 backdrop-blur-md shadow-xl"
          >
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
              Phase {activeItem.id}
            </span>

            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl text-copy">
              {activeItem.title}
            </h1>

            <p className="max-w-lg text-sm sm:text-base md:text-lg leading-relaxed text-copy-lighter">
              {activeItem.description}
            </p>

            <div className="pointer-events-none absolute -right-4 -bottom-6 text-[10rem] font-black leading-none text-copy-lighter/5 select-none">
              {activeItem.id}
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </div>
  </section>
</LayoutComponents>
     );
}
 
export default Work;