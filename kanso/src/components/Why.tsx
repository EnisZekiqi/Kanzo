import { Check, X } from "lucide-react";
import { motion } from "motion/react";
import LayoutComponents from "./LayoutComponents";

const otherTools = [
  "Scattered tools",
  "Manual workflows",
  "Fragmented data",
  "Slow decision-making",
  "Complex setup",
  "Rising costs",
];

const kanso = [
  "One connected workspace",
  "Automated workflows",
  "Centralized data",
  "Clear insights",
  "Simple setup",
  "Predictable pricing",
];

const rowVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.06,
      duration: 0.35,
      ease: "easeOut" as const,
    },
  }),
};

const Why = () => {
  return (
    <LayoutComponents
  className="flex flex-col items-center justify-center "
  style={{
    backgroundImage:
      "radial-gradient(ellipse at center, transparent 45%, var(--background) 100%), radial-gradient(circle, var(--border) 1px, transparent 1px)",
    backgroundSize: "100% 100%, 24px 24px",
    backgroundRepeat: "no-repeat, repeat",
  }}
>
    
    <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mb-8 flex items-center gap-2.5"
      >
        <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)]" />
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
          Why Kanso
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        className="space-y-1 text-center mb-12"
      >
        <h2 className="text-3xl font-base tracking-tight sm:text-5xl">
          Most tools add more complexity.
        </h2>
        <h2 className="text-3xl font-base tracking-tight text-copy-lighter sm:text-5xl">
          Kanso brings the work together.
        </h2>
      </motion.div>

      <div className="mt-10 relative z-10 grid w-full max-w-3xl grid-cols-1 gap-3 rounded-2xl border border-border bg-foreground p-3 md:grid-cols-2 md:gap-0 md:p-0">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="p-4 sm:p-6 md:border-r md:border-border"
        >
          <h3 className="mb-2 text-lg font-medium text-copy">
            Other tools
          </h3>
          <p className="mb-3 text-sm text-balance leading-relaxed text-copy-lighter">
            More systems to manage, more friction to work through.
          </p>

          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-2"
          >
            {otherTools.map((item, index) => (
              <motion.li
                key={item}
                custom={index}
                variants={rowVariants}
                className="flex items-center gap-3 py-1 mt-1 text-sm text-copy-lighter"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-copy-lighter/10">
                  <X size={14} aria-hidden="true" />
                </span>
                <span>{item}</span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="rounded-xl border border-primary/20 bg-background/60 p-4 shadow-[0_0_40px_rgba(0,0,0,0.06)] sm:p-6 md:m-3"
        >
          <div className="mb-2 flex items-center gap-2">
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6 fill-copy"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M11.53 2a4.37 4.37 0 0 0 4.35 4.35h1.78v1.7A4.35 4.35 0 0 0 22 12.4V2.84A.85.85 0 0 0 21.16 2H11.53M6.77 6.8a4.36 4.36 0 0 0 4.34 4.34h1.8v1.72a4.36 4.36 0 0 0 4.34 4.34V7.63a.84.84 0 0 0-.83-.83H6.77M2 11.6a4.34 4.34 0 0 0 4.35 4.34h1.78v1.72A4.36 4.36 0 0 0 12.47 22v-9.57a.85.85 0 0 0-.84-.84H2Z" />
            </svg>
            <h3 className="text-lg font-medium text-copy">Kanso</h3>
          </div>
          <p className="mb-3 text-sm leading-relaxed text-balance text-copy-lighter">
            One calmer system for moving good work forward.
          </p>

          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-2"
          >
            {kanso.map((item, index) => (
              <motion.li
                key={item}
                custom={index}
                variants={rowVariants}
                className="flex items-center  gap-3 py-1 mt-1 text-sm text-copy"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Check
                    className="text-primary"
                    size={14}
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                </span>
                <span>{item}</span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </LayoutComponents>
  );
};

export default Why;
