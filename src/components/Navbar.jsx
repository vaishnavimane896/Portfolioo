import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { personal } from "../data/personal";

const links = ["home", "about", "skills", "projects", "experience", "contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((id) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled ? "border-b border-line bg-bg/80 backdrop-blur-md" : "bg-transparent"}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href="#home" className="text-lg font-bold tracking-tight">
          {personal.name}<span className="text-accent">.</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((id) => (
            <li key={id} className="relative">
              <a href={`#${id}`} aria-current={active === id ? "page" : undefined}
                className={`relative block rounded-full px-3.5 py-2 text-sm capitalize transition-colors ${active === id ? "text-fg" : "text-muted hover:text-fg"}`}>
                {active === id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/[0.07]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
                {id}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href={personal.resumeUrl} download
            className="hidden items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-bg transition hover:-translate-y-0.5 sm:inline-flex">
            <Download size={15} /> Download Resume
          </a>
          <button className="grid size-10 place-items-center rounded-xl border border-line md:hidden" aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-line bg-bg/95 backdrop-blur-md md:hidden">
            <ul className="flex flex-col gap-1 p-4">
              {links.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={() => setOpen(false)}
                    className={`block rounded-xl px-4 py-3 capitalize ${active === id ? "bg-white/[0.07] text-fg" : "text-muted"}`}>{id}</a>
                </li>
              ))}
              <li>
                <a href={personal.resumeUrl} download className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 font-semibold text-bg">
                  <Download size={16} /> Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
