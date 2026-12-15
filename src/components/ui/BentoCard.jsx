import { motion } from "motion/react";

export default function BentoCard({ title, icon: Icon, className = "", tone = "bg-card", children }) {
  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={`group rounded-3xl border border-line p-6 transition-colors hover:border-white/20 ${tone} ${className}`}
    >
      <header className="mb-4 flex items-center gap-2 text-sm font-medium text-muted">
        {Icon && <Icon size={16} className="text-accent" />}
        <h3>{title}</h3>
      </header>
      {children}
    </motion.article>
  );
}
