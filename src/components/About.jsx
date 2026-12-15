import { Briefcase, Compass, Layers, MapPin, User } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { personal } from "../data/personal";
import { skills } from "../data/skills";
import { timeline } from "../data/experience";
import BentoCard from "./ui/BentoCard";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function About() {
  const job = timeline[0];
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading title="About me" sub="A quick look at how I work, what I use and what I'm doing now." />
      <Reveal>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          <BentoCard title="About" icon={User} className="md:col-span-2 lg:col-span-4 lg:row-span-2">
            <p className="max-w-2xl text-lg leading-relaxed">{personal.about}</p>
            <p className="mt-6 border-l-2 border-accent pl-4 text-muted">{personal.philosophy}</p>
          </BentoCard>

          <BentoCard title="Tech stack" icon={Layers} className="md:col-span-2 lg:col-span-2 lg:row-span-2" tone="bg-bg2">
            <div className="space-y-4">
              {skills.map((g) => (
                <div key={g.category}>
                  <p className="text-xs text-muted">{g.category}</p>
                  <p className="mt-1 text-sm leading-relaxed">{g.items.map((i) => i.name).join(", ")}</p>
                </div>
              ))}
            </div>
          </BentoCard>

          <BentoCard title="Current focus" icon={Compass} className="lg:col-span-2">
            <p className="text-sm"><span className="text-muted">Building:</span> {personal.focus.building}</p>
            <p className="mt-2 text-sm"><span className="text-muted">Learning:</span> {personal.focus.learning}</p>
          </BentoCard>

          <BentoCard title="Experience" icon={Briefcase} className="lg:col-span-2" tone="bg-bg2">
            <p className="font-semibold">{job.title}</p>
            <p className="text-sm text-muted">{job.org} · {job.period}</p>
          </BentoCard>

          <BentoCard title="GitHub" icon={FaGithub} className="lg:col-span-3">
            {personal.github
              ? <a href={personal.github} target="_blank" rel="noreferrer" className="link-u font-medium text-accent">View my repositories on GitHub</a>
              : <p className="text-sm text-muted">Add your GitHub URL in <code>src/data/personal.js</code> to show it here.</p>}
          </BentoCard>

          <BentoCard title="Location & availability" icon={MapPin} className="lg:col-span-3" tone="bg-bg2">
            <p className="font-medium">{personal.location}</p>
            <p className="mt-1 text-sm text-accent">Available for opportunities</p>
          </BentoCard>
        </div>
      </Reveal>
    </section>
  );
}
