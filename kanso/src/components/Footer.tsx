import { Heart } from "lucide-react";

const navigationLinks = [
    { title: "Home", url: "/" },
    { title: "About", url: "/about" },
    { title: "Contact", url: "/contact" },
];

const socialLinks = [
    { title: "GitHub", url: "https://github.com" },
    { title: "LinkedIn", url: "https://linkedin.com" },
    { title: "X", url: "https://x.com" },
];

const Footer = () => {
    
    return ( 
        <footer className="w-full grid grid-cols-3 relative isolate overflow-hidden justify-items-stretch bg-transparent border-t border-border p-8">
          
            <div className="relative z-10 space-y-2 w-full col-span-3 md:col-span-2">
                <div className="flex items-center gap-2">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-copy" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <title>atlassian_jira</title> <rect width="24" height="24" fill="none"></rect> <path d="M11.53,2a4.37,4.37,0,0,0,4.35,4.35h1.78v1.7A4.35,4.35,0,0,0,22,12.4V2.84A.85.85,0,0,0,21.16,2H11.53M6.77,6.8a4.36,4.36,0,0,0,4.34,4.34h1.8v1.72a4.36,4.36,0,0,0,4.34,4.34V7.63a.84.84,0,0,0-.83-.83H6.77M2,11.6a4.34,4.34,0,0,0,4.35,4.34H8.13v1.72A4.36,4.36,0,0,0,12.47,22V12.43a.85.85,0,0,0-.84-.84H2Z"></path> </g></svg>
                <h3 className="text-copy font-medium text-lg">Kanso</h3>
            </div>
            <p className="text-copy-lighter text-balance max-w-md text-sm font-light ">The platform that automates your busywork - so your team can focus on what matters.</p>
            </div>
            <div className="relative z-10 col-span-3 mt-4 md:mt-0 md:col-span-1 w-full grid grid-cols-2 gap-8 pb-4">
                <div className="space-y-2">
                    <h3 className="text-base md:text-lg text-copy">Navigation</h3>
                    {navigationLinks.map((items)=>(
                        <div className="text-copy-lighter text-sm md:text-base cursor-pointer w-fit hover:text-copy-light transition-all duration-300">
                            {items.title}
                        </div>
                    ))}
                </div>
                <div className="space-y-2">
                    <h3 className="text-base md:text-lg text-copy">Socials</h3>
                    {socialLinks.map((items)=>(
                        <div className="text-copy-lighter text-sm md:text-base cursor-pointer w-fit hover:text-copy-light transition-all duration-300">
                            {items.title}
                        </div>
                    ))}
                </div>
            </div>
            <div className="relative z-10 col-span-3 flex items-center justify-between pt-4 border-t border-border">
                <p className="text-copy-lighter text-xs">©{new Date().getFullYear()} <strong className="text-copy">Kanso</strong> All rights reserved</p>
                <span className="text-copy-lighter hidden md:flex items-center gap-1.5 text-sm font-light">Made with <Heart className="fill-primary" size={16}/> by <b className="text-copy">Enis Zekiqi</b></span>
            </div>
        </footer>
     );
}
 
export default Footer;
