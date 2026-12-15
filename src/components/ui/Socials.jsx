import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";
import { personal } from "../../data/personal";

export default function Socials({ className = "" }) {
  const items = [
    { href: personal.github, label: "GitHub", Icon: FaGithub },
    { href: personal.linkedin, label: "LinkedIn", Icon: FaLinkedin },
    { href: `mailto:${personal.email}`, label: "Email", Icon: Mail },
  ].filter((i) => i.href);
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {items.map(({ href, label, Icon }) => (
        <a key={label} href={href} aria-label={label} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
          className="grid size-10 place-items-center rounded-xl border border-line text-muted transition hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent">
          <Icon size={18} />
        </a>
      ))}
    </div>
  );
}
