import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState,useEffect } from "react";

const Navbar = () => {
    const [isScrolled,setIsScrolled]=useState(false)///// scrolled state 
    const [open,setOpen]=useState(false)///mobile drawer

    const links = [
        { title: "Home", url: "/" },
        { title: "Projects", url: "/projects" },
        { title: "About", url: "/about" },
        { title: "Contact", url: "/contact" },
    ];
     useEffect(() => {
        const handleScroll = () => {
          const nextIsScrolled = window.scrollY > 22;

          setIsScrolled(nextIsScrolled);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return ( 
        <section className="fixed w-full md:sticky top-0 z-200 p-3 md:p-0">
       <nav
  className={`navbar flex w-full flex-col  px-4 py-2 transition-[background-color,box-shadow] duration-300 md:flex-row md:items-center md:border-none md:p-3 ${
    open
      ? "rounded-3xl border border-primary-dark/30 bg-background/85 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl"
      : `rounded-full  ${isScrolled ? "border border-border/50 bg-background/80 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-lg" : "bg-transparent"}`
  }`}
>
        <div className="flex w-full items-center justify-between gap-6">
        <div className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" className="w-6 h-6 fill-copy" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <title>atlassian_jira</title> <rect width="24" height="24" fill="none"></rect> <path d="M11.53,2a4.37,4.37,0,0,0,4.35,4.35h1.78v1.7A4.35,4.35,0,0,0,22,12.4V2.84A.85.85,0,0,0,21.16,2H11.53M6.77,6.8a4.36,4.36,0,0,0,4.34,4.34h1.8v1.72a4.36,4.36,0,0,0,4.34,4.34V7.63a.84.84,0,0,0-.83-.83H6.77M2,11.6a4.34,4.34,0,0,0,4.35,4.34H8.13v1.72A4.36,4.36,0,0,0,12.47,22V12.43a.85.85,0,0,0-.84-.84H2Z"></path> </g></svg>
            <h3 className="text-copy font-medium text-lg">Kanzo</h3>
        </div>
        <div className="hidden md:flex items-center gap-4">
            {links.map((link)=>(
                <div className="text-copy-light group relative cursor-pointer hover:text-copy transition-all duration-300" key={link.title}>
                    {link.title}
                    <span className="w-0 h-[1px] absolute top-6 left-0 rounded-full bg-primary group-hover:w-full transition-all duration-300"/>
                </div>
            ))}
        </div>
        <div className="flex items-center gap-4">
            <Link to="/login" className="hidden md:block text-copy cursor-pointer">Sign In</Link>
            <button className="rounded-full hidden md:block border border-copy/30 cursor-pointer px-6 py-3 text-sm font-medium text-copy transition-colors hover:border-copy/50">Explore our Work</button>
            <button
              onClick={() => setOpen((prev) => !prev)}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-linear-to-bl from-foreground to-primary-content/70 text-copy transition-transform duration-300 hover:scale-105 md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
        </div>
        </div>
        <div
          id="mobile-menu"
          className={`w-full overflow-hidden transition-all duration-300 md:hidden ${open ? "max-h-80 pb-3 pt-5 opacity-100" : "max-h-0 opacity-0"}`}
        >
          <div className="border-t border-border/60 pt-3">
            {links.map((link) => (
              <a
                href={link.url}
                key={link.title}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-3 text-copy-light transition-colors hover:bg-copy/5 hover:text-copy"
              >
                {link.title}
              </a>
            ))}
          </div>
            <Link
              className="mt-3 flex w-full items-center justify-center rounded-2xl border border-copy/10 bg-copy px-4 py-3 text-sm font-medium text-background shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-copy/90 hover:shadow-md active:translate-y-0"
              to="/login"
            >
              Sign in and keep creating
            </Link>
        </div>
        </nav>
        </section>
     );
}
 
export default Navbar;
