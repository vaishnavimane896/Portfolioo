export default function SectionHeading({ title, sub }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 leading-relaxed text-muted">{sub}</p>}
    </div>
  );
}
