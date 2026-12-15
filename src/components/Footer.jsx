import { ArrowUp } from "lucide-react";
import { personal } from "../data/personal";
import Socials from "./ui/Socials";

const links = ["about", "skills", "projects", "experience", "contact"];

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-bold">{personal.name}<span className="text-accent">.</span></p>
          <p className="mt-1 text-sm text-muted">Building reliable web applications, end to end.</p>
        </div>
        <ul className="flex flex-wrap gap-5 text-sm text-muted">
          {links.map((l) => <li key={l}><a className="link-u capitalize hover:text-fg" href={`#${l}`}>{l}</a></li>)}
        </ul>
        <div className="flex items-center gap-3">
          <Socials />
          <a href="#home" aria-label="Back to top" className="grid size-10 place-items-center rounded-xl bg-accent text-bg transition hover:-translate-y-1"><ArrowUp size={18} /></a>
        </div>
      </div>
      <p className="pb-8 text-center text-xs text-muted">© {new Date().getFullYear()} {personal.name}. All rights reserved.</p>
    </footer>
  );
}
