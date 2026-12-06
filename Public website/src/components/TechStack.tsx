import { SKILLS_DATA } from '../data';

export default function TechStack() {
  return (
    <section id="tech-stack" className="pt-24 pb-12 px-5 sm:px-8 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-12">
        <p className="text-xs font-medium tracking-wide text-[var(--text-secondary)] mb-3">
          Engineering Stack
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--text-primary)] mb-5">
          Tech Stack &amp; Experience.
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          Core languages, frameworks, and systems architectures across desktop AI, web applications, and native Android.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {SKILLS_DATA.map((category, idx) => (
          <div key={category.name} className="rounded-3xl apple-card p-7">
            <div className="pb-4 mb-5 border-b border-[var(--border-subtle)] flex items-baseline justify-between">
              <h2 className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">
                {category.name}
              </h2>
              <span className="text-xs font-mono text-[var(--text-tertiary)]">0{idx + 1}</span>
            </div>

            <div className="space-y-4">
              {category.skills.map((skill) => (
                <div key={skill.name} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[var(--text-primary)] font-medium">{skill.name}</span>
                    <span className="text-[var(--text-secondary)] font-mono">
                      {skill.proficiency}%
                    </span>
                  </div>
                  <div className="h-[2px] w-full bg-[var(--border-subtle)] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[var(--text-primary)] rounded-full"
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
