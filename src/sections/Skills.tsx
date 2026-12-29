import { useRef, type CSSProperties } from "react";
import { Chart, Chat, Code, Layers, ShieldCheck } from "../components/icons";
import { SectionHeader } from "../components/SectionHeader";
import { useScrollProgress } from "../hooks/useScrollProgress";
import { useI18n } from "../i18n/context";

const STEP_COLORS = ["#7c3aed", "#c026d3", "#ec4899", "#f59e0b", "#06b6d4"];

/** One picture per step, in the order of the dictionary. */
const STEP_ICONS = [Chat, Layers, Code, ShieldCheck, Chart];

/** The life of a project in plain words, one step per screen while scrolling. */
export function Skills() {
  const { t } = useI18n();
  const { steps, also, languages } = t.skills;
  const track = useRef<HTMLDivElement>(null);
  useScrollProgress(track);

  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-20 py-24 md:py-32">
      <div className="container-page">
        <SectionHeader id="skills-title" index="02" eyebrow={t.skills.eyebrow} title={t.skills.title} intro={t.skills.intro} />

        <div ref={track} className="steps-track" style={{ "--progress": 0 } as CSSProperties}>
          <div className="steps-stage">
            <div aria-hidden className="step-bar mb-6 h-1 overflow-hidden rounded-full bg-line">
              <div className="h-full origin-left scale-x-(--progress) bg-gradient-to-r from-primary via-pink to-sun" />
            </div>

            <ol className="steps-list space-y-6">
              {steps.map((step, i) => {
                const Icon = STEP_ICONS[i]!;
                return (
                <li
                  key={step.title}
                  className="step panel border-t-4 p-6 md:p-12"
                  style={
                    {
                      "--i": i,
                      "--lo": i === 0 ? 0 : -9,
                      "--hi": i === steps.length - 1 ? 0 : 9,
                      borderTopColor: STEP_COLORS[i],
                    } as CSSProperties
                  }
                >
                  <div className="flex items-center justify-between gap-4" style={{ color: STEP_COLORS[i] }}>
                    <p className="font-display text-6xl leading-none font-extrabold md:text-8xl">0{i + 1}</p>
                    <Icon className="size-16 md:size-28" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-4 text-2xl font-extrabold md:text-4xl">{step.title}</h3>

                  <div className="mt-6 grid gap-5 md:grid-cols-2 md:gap-10">
                    <div>
                      <p className="eyebrow">{t.skills.doLabel}</p>
                      <p className="mt-2 leading-relaxed text-soft md:text-lg">{step.what}</p>
                    </div>
                    <div>
                      <p className="eyebrow">{t.skills.gainLabel}</p>
                      <p className="mt-2 leading-relaxed font-medium md:text-lg">{step.gain}</p>
                    </div>
                  </div>

                  <p className="mt-6 border-t border-line pt-4 text-sm leading-relaxed text-soft">
                    <strong className="font-display text-ink">{step.skill.title}.</strong> {step.skill.proof}
                  </p>
                </li>
                );
              })}
            </ol>
          </div>
        </div>

        <h3 className="eyebrow mt-12">{t.skills.alsoLabel}</h3>
        <ul className="mt-5 grid gap-6 md:grid-cols-3">
          {also.map((item) => (
            <li key={item.title} className="border-t border-line pt-4">
              <p className="font-display text-base font-bold">{item.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-soft">{item.proof}</p>
            </li>
          ))}
        </ul>


        <ul aria-label={languages.label} className="mt-6 flex flex-wrap gap-2">
          {languages.items.map((lang) => (
            <li key={lang} className="chip">
              {lang}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
