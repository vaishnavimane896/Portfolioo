import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects } from "../data/projects";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

function Preview({ project }) {
  return project.image ? (
    <img src={import.meta.env.BASE_URL + project.image} alt={`${project.name} preview`} loading="lazy" className="size-full object-cover" />
  ) : (
    <div className="grid size-full place-items-center bg-bg2" role="img" aria-label={`${project.name} screenshot placeholder`}>
      <span className="text-5xl font-extrabold tracking-tighter text-white/10">{project.name.split(" ").map((w) => w[0]).join("").slice(0, 3)}</span>
    </div>
  );
}

function Card({ project, onOpen, large }) {
  return (
    <motion.button type="button" onClick={() => onOpen(project)} whileHover="hover" initial="rest"
      className={`group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-line bg-card text-left transition-colors hover:border-white/20 ${large ? "lg:flex-row" : ""}`}>
      <div className={`relative overflow-hidden ${large ? "aspect-video lg:aspect-auto lg:min-h-80 lg:w-1/2" : "aspect-video"}`}>
        <motion.div className="size-full" variants={{ rest: { scale: 1 }, hover: { scale: 1.05 } }} transition={{ duration: 0.5 }}>
          <Preview project={project} />
        </motion.div>
        <div className="absolute inset-0 grid place-items-center bg-bg/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <span className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-bg">View project</span>
        </div>
      </div>
      <div className={`flex flex-1 flex-col p-6 ${large ? "lg:p-8" : ""}`}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className={`font-bold ${large ? "text-2xl" : "text-xl"}`}>{project.name}</h3>
            <p className="text-sm text-muted">{project.tagline}</p>
          </div>
          <motion.span variants={{ rest: { x: 0, y: 0 }, hover: { x: 3, y: -3 } }} className="text-accent"><ArrowUpRight /></motion.span>
        </div>
        <p className="mt-4 leading-relaxed text-muted">{project.description}</p>
        <ul className="mt-auto flex flex-wrap gap-2 pt-5">
          {project.stack.map((t) => <li key={t} className="rounded-full border border-line bg-bg2 px-3 py-1 text-xs text-fg">{t}</li>)}
        </ul>
      </div>
    </motion.button>
  );
}

function Modal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[60] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <motion.div role="dialog" aria-modal="true" aria-label={project.name}
        initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-line bg-card">
        <button onClick={onClose} aria-label="Close" autoFocus className="absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-full bg-bg/80"><X size={16} /></button>
        <div className="aspect-video"><Preview project={project} /></div>
        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <h3 className="text-2xl font-bold">{project.name}</h3>
            <p className="text-muted">{project.tagline}</p>
          </div>
          <div><h4 className="mb-1 text-sm font-semibold text-accent">Problem solved</h4><p className="leading-relaxed text-muted">{project.problem}</p></div>
          <div>
            <h4 className="mb-2 text-sm font-semibold text-accent">Key features</h4>
            <ul className="list-disc space-y-1.5 pl-5 text-muted marker:text-accent">{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
          <ul className="flex flex-wrap gap-2">{project.stack.map((t) => <li key={t} className="rounded-full border border-line bg-bg2 px-3 py-1 text-xs">{t}</li>)}</ul>
          <div className="flex flex-wrap gap-3">
            {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium hover:border-white/30"><FaGithub /> Source code</a>}
            {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg"><ArrowUpRight size={16} /> Live demo</a>}
            {!project.github && !project.live && <p className="text-sm text-muted">Add repository and demo links in <code>src/data/projects.js</code>.</p>}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const [featured, ...rest] = projects;
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading title="Featured projects" sub="Four full-stack builds. Select a project to see the problem it solves and its key features." />
      <Reveal><Card project={featured} onOpen={setSelected} large /></Reveal>
      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {rest.map((p, i) => <Reveal key={p.id} delay={i * 0.07}><Card project={p} onOpen={setSelected} /></Reveal>)}
      </div>
      <AnimatePresence>{selected && <Modal project={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </section>
  );
}
