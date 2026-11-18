import LayoutComponents from "./LayoutComponents";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";

const Teams = () => {
  const teamItems = [
    {
      id: "01",
      values: "84",
      title: "Product teams",
      description:
        "Cross-functional product teams move from insight to launch with a clear system, a shared narrative, and fast feedback loops.",
    },
    {
      id: "02",
      values: "2.3M",
      title: "Teams & Employees",
      description:
        "Campaigns, landing pages, and brand moments stay consistent while scaling across channels without losing momentum.",
    },
    {
      id: "03",
      values: "99.98%",
      title: "Success Rate",
      description:
        "Design systems and user experiences stay polished, measurable, and cohesive from first concept to final rollout.",
    },
    {
      id: "04",
      values: "11 min",
      title: "Bug Fixes",
      description:
        "Internal workflows, handoff rituals, and stakeholder updates become clearer, faster, and easier to trust at scale.",
    },
  ];

  const teamsRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: teamsRef,
  
  });

 
  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextIndex = Math.min(
      teamItems.length - 1,
      Math.round(latest * (teamItems.length - 1))
    );

    setActiveIndex((currentIndex) =>
      currentIndex === nextIndex ? currentIndex : nextIndex
    );
  });

  const activeItem = teamItems[activeIndex];

  return (
    <LayoutComponents>
  <div ref={teamsRef} className="relative h-[150vh]">
    <div className="sticky top-[10vh] flex flex-col justify-center space-y-8">
      
      {/* Section Subtitle */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex items-center justify-center gap-2.5"
      >
        <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_var(--color-primary)]" />
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Built for teams
        </p>
      </motion.div>

      {/* Dynamic Active Title */}
      <div className="min-h-[5rem] flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.h3 
            key={activeItem?.id || "default"}
            initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-6xl font-normal tracking-tight text-copy text-center px-4"
          >
            {activeItem?.title}
          </motion.h3>
        </AnimatePresence>
      </div>

      {/* Team Cards Grid */}
      <div className="relative grid grid-cols-1 gap-6 justify-items-center md:grid-cols-2 lg:grid-cols-4 lg:gap-4 max-w-7xl mx-auto w-full px-4">
        {teamItems.map((item, index) => {
          const isActive = activeIndex === index;
          
          return (
            <motion.div
              key={item.id}
              animate={{ 
                opacity: isActive ? 1 : 0.4,
                scale: isActive ? 1.02 : 1 
              }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className={`relative flex min-h-[14rem] w-full max-w-xs flex-col items-center justify-center gap-4 px-6 py-8 rounded-2xl transition-colors duration-300 ${
                isActive ? " " : "bg-transparent"
              }`}
            >
              {/* Animated Top Border */}
              {isActive && (
                <motion.div
                  layoutId="team-top-border"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  className="pointer-events-none absolute mask-x-from-100% mask-x-to-100% -left-2 -right-2 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_12px_var(--color-primary)]"
                />
              )}

              {/* Animated Bottom Border */}
              {isActive && (
                <motion.div
                  layoutId="team-bottom-border"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  className="pointer-events-none absolute mask-x-from-100% mask-x-to-100% -left-2 -right-2 bottom-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_12px_var(--color-primary)]"
                />
              )}

              <span className="text-xs font-mono font-medium tracking-[0.2em] text-primary/80">
                {item.id}
              </span>
              
              <h4 className="relative text-3xl md:text-4xl font-light tracking-tight text-copy">
                {item.values}
              </h4>
              
              <p className="max-w-xs text-center text-sm font-light leading-relaxed text-copy-light">
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </div>

    </div>
  </div>
</LayoutComponents>
  );
};

export default Teams;
