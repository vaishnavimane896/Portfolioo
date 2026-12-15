import { motion } from "motion/react";
import { Award, Briefcase, GraduationCap } from "lucide-react";
import { timeline } from "../data/experience";
import SectionHeading from "./ui/SectionHeading";

const icons = { work: Briefcase, edu: GraduationCap, cert: Award };

export default function Experience() {
  return (
    <section id="experience" className="bg-bg2/60 py-24">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHeading title="Experience & education" sub="Work, studies and certifications." />
        <ol className="relative ml-4 border-l border-line">
          {timeline.map((t, i) => {
            const Icon = icons[t.type];
            return (
              <motion.li key={t.title} className="relative mb-10 pl-8 last:mb-0"
                initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}>
                <span className="absolute -left-[17px] top-0 grid size-8 place-items-center rounded-full border border-line bg-card text-accent"><Icon size={15} /></span>
                <h3 className="font-semibold">{t.title}</h3>
                <p className="text-sm text-muted">{t.org}{t.period && ` · ${t.period}`}</p>
                {t.points.length > 0 && (
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-accent">
                    {t.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                )}
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
