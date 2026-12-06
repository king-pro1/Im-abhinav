import { EXPERIENCE_DATA } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="pt-12 pb-24 px-5 sm:px-8 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-10">
        <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
          Engineering Timeline
        </h2>
      </div>

      <div className="space-y-5">
        {EXPERIENCE_DATA.map((exp) => (
          <article key={exp.id} className="rounded-3xl apple-card p-7 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="text-xl font-semibold text-[var(--text-primary)]">{exp.role}</h3>
                <p className="text-sm text-[var(--accent)]">{exp.company}</p>
              </div>
              <span className="text-xs font-mono text-[var(--text-secondary)]">{exp.period}</span>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {exp.description.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {exp.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-[10px] font-mono text-[var(--text-secondary)] bg-[var(--bg-inset)] border border-[var(--border-subtle)] px-2.5 py-0.5 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
