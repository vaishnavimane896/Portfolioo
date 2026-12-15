import { useState } from "react";
import { Mail, Phone, Send } from "lucide-react";
import { personal } from "../data/personal";
import Reveal from "./ui/Reveal";
import Socials from "./ui/Socials";

const empty = { name: "", email: "", subject: "", message: "" };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Enter a valid email address.";
  if (v.subject.trim().length < 3) e.subject = "Enter a subject.";
  if (v.message.trim().length < 10) e.message = "Write at least 10 characters.";
  return e;
}

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [opened, setOpened] = useState(false);

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    // No backend configured: open the visitor's email app with the message filled in.
    const body = `${values.message}\n\n— ${values.name} (${values.email})`;
    window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  const field = "w-full rounded-xl border border-line bg-bg2 px-4 py-3 text-sm outline-none transition focus:border-accent";

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-24">
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Have an idea? Let's build something great together.</h2>
          <div className="mt-8 space-y-3 text-muted">
            <a href={`mailto:${personal.email}`} className="link-u flex w-fit items-center gap-3 hover:text-fg"><Mail size={18} className="text-accent" /> {personal.email}</a>
            <a href={`tel:${personal.phone.replace(/\s/g, "")}`} className="link-u flex w-fit items-center gap-3 hover:text-fg"><Phone size={18} className="text-accent" /> {personal.phone}</a>
          </div>
          <Socials className="mt-6" />
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="space-y-4 rounded-3xl border border-line bg-card p-6 sm:p-8">
            {[["name", "Name", "text"], ["email", "Email", "email"], ["subject", "Subject", "text"]].map(([k, label, type]) => (
              <div key={k}>
                <label htmlFor={k} className="mb-1.5 block text-sm text-muted">{label}</label>
                <input id={k} type={type} value={values[k]} onChange={set(k)} className={field}
                  aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-err` : undefined} />
                {errors[k] && <p id={`${k}-err`} className="mt-1 text-sm text-red-400">{errors[k]}</p>}
              </div>
            ))}
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm text-muted">Message</label>
              <textarea id="message" rows={5} value={values.message} onChange={set("message")} className={field}
                aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} />
              {errors.message && <p id="message-err" className="mt-1 text-sm text-red-400">{errors.message}</p>}
            </div>
            <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-bg transition hover:-translate-y-0.5">
              <Send size={16} /> Send message
            </button>
            <p className="text-sm text-muted" aria-live="polite">
              {opened ? "Your email app should open with the message ready to send. If it doesn't, email me directly at the address on the left." : "This opens your email app with your message filled in."}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
