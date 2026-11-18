import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';
import LayoutComponents from './LayoutComponents';

const STATEMENT =
  'We work in the dark on purpose — reducing each brand to one true signal, then building it into something that feels inevitable.';

interface WordProps {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  isHighlighted?: boolean;
}

const Word = ({ children, progress, range, isHighlighted }: WordProps) => {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative mr-[0.28em] inline-block">
      <motion.span
        style={{ opacity }}
        className={isHighlighted ? 'italic text-primary' : 'text-copy'}
      >
        {children}
      </motion.span>
    </span>
  );
};

const AboutUs = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 1', 'end 0.65'],
  });

  const words = STATEMENT.split(' ');

  return (
    <LayoutComponents>
      <div ref={containerRef} className="relative">
        {/* Eyebrow Tag */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-8 flex items-center gap-2.5"
        >
          <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)]" />
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
            What Kanso Does
          </p>
        </motion.div>

        {/* Scroll-Illuminated Statement */}
        <h2 className="max-w-5xl text-3xl font-medium leading-[1.15] tracking-tight text-balance sm:text-5xl lg:text-6xl">
          {words.map((word, index) => {
            const start = index / words.length;
            const end = start + 1.9 / words.length;
            const isHighlighted = word.toLowerCase().includes('brand');

            return (
              <Word
                key={index}
                progress={scrollYProgress}
                range={[start, end]}
                isHighlighted={isHighlighted}
              >
                {word}
              </Word>
            );
          })}
        </h2>
      </div>
      <div className="mt-12 flex flex-col gap-6 border-t border-border/60 pt-6 text-sm text-copy-light sm:flex-row sm:items-center sm:justify-between">
  <p className="max-w-md">
    Strategy, identity, and digital experiences for brands that want to feel unmistakable.
  </p>

  <div className="flex gap-4 text-xs uppercase tracking-[0.18em] text-copy-light">
    <span>Strategy</span>
    <span>Identity</span>
    <span>Digital</span>
  </div>
</div>
    </LayoutComponents>
  );
};

export default AboutUs;