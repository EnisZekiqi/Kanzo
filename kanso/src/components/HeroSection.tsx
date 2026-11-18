import DarkVeil from "./DarkVeil";
import { Link } from '@tanstack/react-router'

const HeroSection = () => {
    return (
 <section id="center" className="relative flex min-h-screen w-full items-center overflow-hidden lg:mask-x-from-95% lg:mask-x-to-100% lg:mask-y-from-70% lg:mask-y-to-100%">
        <div className="absolute inset-0">
          <DarkVeil
          color="#21d2ed"
          speed={1.1}
          scale={1}
          rotation={10}
          flow={1}
          warp={0}
          variation={0}
          sheen={0}
          glow={0.3}
          brightness={0.8}
          grain={0.05}
          quality={0.5}
          fade={0.65}
          opacity={1}
          mouseInteraction
          mouseStrength={1}
          intro
          lightMode={false}
        />
        </div>
        <div className="pointer-events-none absolute inset-0 " />
        <div className="noise pointer-events-none absolute inset-0" />
        <div className="relative z-10 w-full px-6 py-32 sm:px-10 lg:px-24">
            <div className=" text-center">
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-primary sm:text-sm">
        Calm digital experiences
        </p>

        <h1 className="max-w-7xl text-5xl font-medium leading-[1] tracking-tight text-copy sm:text-6xl lg:text-8xl">
        Simplicity that moves people.
        </h1>

        <div className="mt-7 flex w-full items-center justify-center">
        <p className="max-w-lg rounded-2xl border border-copy/10 bg-background/45 md:bg-background/55 px-4 py-3 text-sm leading-relaxed text-copy-light shadow-lg backdrop-blur-md sm:border-0  sm:px-0 sm:py-0 sm:text-lg sm:text-copy-lighter sm:shadow-none sm:backdrop-blur-0">
        Kanso creates clear, thoughtful digital products that turn complex ideas
        into experiences people love to use.
        </p>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
        <Link to='/login' className="rounded-full cursor-pointer bg-copy px-6 py-3 text-sm font-medium text-primary-content transition-transform hover:scale-105">
        Start a project
        </Link>
        <button className="rounded-full cursor-pointer border border-copy/30 px-6 py-3 text-sm font-medium text-copy transition-colors hover:border-copy">
        Explore our work
        </button>
        </div>
    </div>
    </div>
     </section>
     );
}
 
export default HeroSection;
