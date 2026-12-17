import { motion } from "motion/react";
import { ArrowDown, Download, MapPin, Sparkles } from "lucide-react";
import { personal } from "../data/personal";
import Socials from "./ui/Socials";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36"
    >
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.25fr_1fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-bg2 px-3.5 py-1.5 text-sm text-muted"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            Available for opportunities
          </motion.p>
          <motion.p variants={item} className="mt-8 text-lg text-muted">
            Hello, I'm {personal.name}.
          </motion.p>
          <motion.h1
            variants={item}
            className="mt-3 text-5xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Building digital experiences that make an impact.
          </motion.h1>
          <motion.p
            variants={item}
            className="mt-6 text-xl font-semibold text-accent"
          >
            {personal.title}
          </motion.p>
          <motion.p
            variants={item}
            className="mt-4 max-w-xl leading-relaxed text-muted"
          >
            {personal.intro}
          </motion.p>
          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-bg transition hover:-translate-y-0.5"
            >
              Explore my work <ArrowDown size={16} />
            </a>
            <a
              href={personal.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-medium transition hover:-translate-y-0.5 hover:border-white/30"
            >
              <Download size={16} /> Download Resume
            </a>
          </motion.div>
          <motion.div variants={item} className="mt-8">
            <Socials />
          </motion.div>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, y: 30, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 80,
            damping: 16,
            delay: 0.35,
          }}
          className="relative mx-auto w-full max-w-sm rounded-3xl border border-line bg-card p-5"
          aria-label="Developer identity card"
        >
          <div className="grid aspect-[4/4.4] place-items-center overflow-hidden rounded-2xl border border-line bg-bg2">
            {personal.photo ? (
              <img
                src={/^https?:\/\//.test(personal.photo) ? personal.photo : import.meta.env.BASE_URL + personal.photo}
                alt={personal.name}
                width="400"
                height="440"
                className="size-full object-cover"
              />
            ) : (
              <span
                className="text-7xl font-extrabold tracking-tighter text-white/10"
                aria-hidden
              >
                {personal.initials}
              </span>
            )}
          </div>
          <div className="mt-5 flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold">{personal.name}</p>
              <p className="text-sm text-muted">{personal.title}</p>
            </div>
            <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
              Intern @ Loyanox
            </span>
          </div>
          <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex items-center gap-2 text-muted">
              <MapPin size={14} className="text-accent" />
              <dt className="sr-only">Location</dt>
              <dd>{personal.location}</dd>
            </div>
            <div className="flex items-start gap-2 text-muted">
              <Sparkles size={14} className="mt-0.5 shrink-0 text-accent" />
              <dt className="sr-only">Currently</dt>
              <dd>Learning: {personal.focus.learning}</dd>
            </div>
          </dl>
        </motion.aside>
      </div>
    </section>
  );
}