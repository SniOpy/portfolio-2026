import { Reveal } from "../components/Reveal";
import { SectionHeader } from "../components/SectionHeader";
import { CORE_STACK } from "../data/projects";
import { useI18n } from "../i18n/context";
import { cn } from "../lib/cn";

const GROUP_COLORS = ["#7c3aed", "#c026d3", "#ec4899", "#f59e0b", "#06b6d4"];

/** Hard skills grouped by domain, soft skills each backed by a concrete proof. */
export function Skills() {
  const { t } = useI18n();
  const { hard, soft, languages } = t.skills;

  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-20 py-24 md:py-32">
      <div className="container-page">
        <SectionHeader id="skills-title" index="05" eyebrow={t.skills.eyebrow} title={t.skills.title} intro={t.skills.intro} />

        <div className="grid items-start gap-12 lg:grid-cols-[3fr_2fr]">
          <div>
            <h3 className="font-mono text-xs tracking-[0.12em] text-muted uppercase">{hard.label}</h3>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {hard.groups.map((group, i) => (
                <Reveal key={group.title} delay={i * 80} className={cn(i === hard.groups.length - 1 && hard.groups.length % 2 === 1 && "sm:col-span-2")}>
                  <div className="panel h-full border-t-4 p-5" style={{ borderTopColor: GROUP_COLORS[i % GROUP_COLORS.length] }}>
                    <p className="font-display text-base font-bold">{group.title}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li key={item} className={cn("chip", item in CORE_STACK && "chip-core")}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-8">
              <h3 className="font-mono text-xs tracking-[0.12em] text-muted uppercase">{languages.label}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {languages.items.map((lang) => (
                  <li key={lang} className="chip">
                    {lang}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div>
            <h3 className="font-mono text-xs tracking-[0.12em] text-muted uppercase">{soft.label}</h3>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {soft.items.map((item, i) => (
                <Reveal as="li" key={item.title} delay={i * 60} className="py-4">
                  <p className="font-display text-base font-bold">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-soft">{item.proof}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
