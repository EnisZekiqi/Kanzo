import React, { useEffect, useState } from "react";
import { motion, useMotionValue } from "motion/react";
import { ChartColumnBig, MessageSquareShare, MousePointer2, Repeat2 } from "lucide-react";



const ONE_SECOND = 1000;
const AUTO_DELAY = ONE_SECOND * 10;
const DRAG_BUFFER = 50;

const SPRING_OPTIONS = {
  type: "spring",
  mass: 3,
  stiffness: 400,
  damping: 50,
} as const;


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
export const SwipeCarousel = () => {
  const [imgIndex, setImgIndex] = useState(0);

  const dragX = useMotionValue(0);

  useEffect(() => {
    const intervalRef = setInterval(() => {
      const x = dragX.get();

      if (x === 0) {
        setImgIndex((pv) => {
          if (pv === useCases.length - 1) {
            return 0;
          }
          return pv + 1;
        });
      }
    }, AUTO_DELAY);

    return () => clearInterval(intervalRef);
  }, []);

  const onDragEnd = () => {
    const x = dragX.get();

    if (x <= -DRAG_BUFFER && imgIndex < useCases.length - 1) {
      setImgIndex((pv) => pv + 1);
    } else if (x >= DRAG_BUFFER && imgIndex > 0) {
      setImgIndex((pv) => pv - 1);
    }
  };

  return (
    <div className="relative overflow-hidden bg-transparent py-8">
      <motion.div
        drag="x"
        dragConstraints={{
          left: 0,
          right: 0,
        }}
        style={{
          x: dragX,
        }}
        animate={{
          translateX: `-${imgIndex * 100}%`,
        }}
        transition={SPRING_OPTIONS}
        onDragEnd={onDragEnd}
        className="flex cursor-grab items-center active:cursor-grabbing"
      >
        <Images imgIndex={imgIndex} />
      </motion.div>

      <Dots imgIndex={imgIndex} setImgIndex={setImgIndex} />
      <GradientEdges />
    </div>
  );
};

const Images = ({ imgIndex }:any) => {
  return (
    <>
      {useCases.map((items, idx) => {
        return (
          <motion.div
            key={idx}
            animate={{
              scale: imgIndex === idx ? 0.95 : 0.85,
            }}
            transition={SPRING_OPTIONS}
            className="relative flex w-screen shrink-0 flex-col overflow-hidden rounded-xl border border-border bg-foreground"
          >
            <div className="relative aspect-video w-full overflow-hidden">
              <motion.div
                initial={{ opacity: 0.7 }}
                animate={{ opacity: [0.7, 0.55, 0.7] }}
                transition={{ duration: 5, ease: "easeOut", repeat: Infinity }}
                className="choose pointer-events-none absolute inset-0"
                aria-hidden="true"
              />
              <img
                src={items.image}
                className="absolute h-[85%] left-10 top-5 w-[85%] rounded-xl object-cover"
                alt={items.title}
              />
            </div>
            <div className="relative z-10 space-y-3 p-5">
              <div className="flex items-center gap-2">
                <span className="rounded-lg border border-border bg-foreground/70 p-1.5">
                  {items.icon}
                </span>
                <h3 className="text-xl text-copy font-normal">{items.title}</h3>
              </div>
              <p className="text-sm font-light text-copy-light">
                {items.description}
              </p>
            </div>
          </motion.div>
        );
      })}
    </>
  );
};

const Dots = ({ imgIndex, setImgIndex }:any) => {
  return (
    <div className="mt-4 flex w-full justify-center gap-2">
      {useCases.map((_, idx) => {
        return (
          <button
            key={idx}
            onClick={() => setImgIndex(idx)}
            className={`h-3 w-3 rounded-full transition-colors ${
              idx === imgIndex ? "bg-copy" : "bg-border"
            }`}
          />
        );
      })}
    </div>
  );
};

const GradientEdges = () => {
  return (
    <>
      <div className="pointer-events-none absolute bottom-0 left-0 top-0 w-[10vw] max-w-[100px] bg-gradient-to-r from-neutral-950/50 to-neutral-950/0" />
      <div className="pointer-events-none absolute bottom-0 right-0 top-0 w-[10vw] max-w-[100px] bg-gradient-to-l from-neutral-950/50 to-neutral-950/0" />
    </>
  );
};
