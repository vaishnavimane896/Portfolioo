import { motion } from "motion/react";
import { skills } from "../data/skills";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="bg-bg2/60 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading title="Technical skills" sub="The tools I use across the stack, grouped by what they do." />
        <div className="space-y-10">
          {skills.map((group) => (
            <Reveal key={group.category}>
              <div className="grid gap-4 md:grid-cols-[200px_1fr]">
                <h3 className="font-semibold">{group.category}</h3>
                <ul className="flex flex-wrap gap-3">
                  {group.items.map(({ name, icon: Icon }) => (
                    <motion.li key={name} whileHover={{ y: -3 }} transition={{ type: "spring", stiffness: 350, damping: 20 }}
                      className="flex items-center gap-2.5 rounded-2xl border border-line bg-card px-4 py-2.5 text-sm transition-colors hover:border-accent/50">
                      <Icon size={18} className="text-accent" aria-hidden /> {name}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
