import { useRef } from "react";
import LayoutComponents from "./LayoutComponents";
import { motion, useScroll, useTransform } from "motion/react";
import { Link } from '@tanstack/react-router'

import DarkVeil from "./DarkVeil";

const Build = () => {
  const buildRef = useRef<HTMLDivElement>(null);
  
  

  return (
    <LayoutComponents>
      <section ref={buildRef} className="relative  mx-auto">
         <div className="absolute inset-0">
          <DarkVeil
          color="#21d2ed"
          speed={1.1}
          scale={1}
          rotation={0}
          flow={1}
          warp={0}
          variation={0}
          sheen={0}
          glow={0.3}
          brightness={0.8}
          grain={0.05}
          quality={0.5}
          fade={0.75}
          opacity={1}
          mouseInteraction
          mouseStrength={1}
          intro
          lightMode={false}
        />
        </div>
        <div className=" h-full md:h-screen flex flex-col items-center justify-center overflow-hidden px-4">
          
        

          {/* Centered Content */}
          <div className="relative z-10 flex flex-col items-center justify-center gap-4 text-center max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex items-center gap-2.5"
            >
              <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)]" />
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
                The Approach
              </p>
            </motion.div>

            <h1 className="text-3xl md:text-7xl font-base text-copy tracking-tight">
              The work doesn't stop. Neither does Knazo.
            </h1>
            <p className="max-w-xl border border-copy/10 rounded-2xl bg-background/45 md:bg-background/55 px-4 py-3 text-sm md:text-base leading-relaxed text-copy-lighter">
                We turn complex workflows into simple systems that help teams move with clarity.
                </p>

                <Link to="/login" className="mt-4 cursor-pointer rounded-full bg-copy px-6 py-3 text-sm font-medium text-primary-content transition-transform hover:scale-105">
                Start a project
                </Link>
           
          </div>

        </div>
      </section>
    </LayoutComponents>
  );
};

export default Build;