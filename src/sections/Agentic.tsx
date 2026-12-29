import { CodeWindow, type CodeLine } from "../components/CodeWindow";
import { ArrowDown } from "../components/icons";
import { Reveal } from "../components/Reveal";
import { SectionHeader } from "../components/SectionHeader";
import { site } from "../data/site";
import { useI18n } from "../i18n/context";
import { Stack } from "./Stack";

const STEP_COLORS = ["#7c3aed", "#c026d3", "#ec4899", "#f59e0b", "#06b6d4", "#84cc16"];

export function Agentic() {
  const { t } = useI18n();
  const { harness, flow, skill, proof } = t.agentic;

  /** Shortened version of a skill file, in the format of my Claude Code setup. */
  const lines: CodeLine[] = [
    [["cm", "---"]],
    [["kw", "name: "], ["fn", "start-ticket"]],
    [["kw", "description: "], ["st", skill.description]],
    [["cm", "---"]],
    ...skill.steps.map((step, i): CodeLine => [["fn", `${i + 1}. `], ["tx", step]]),
  ];

  return (
    <section id="agentic" aria-labelledby="agentic-title" className="scroll-mt-20 py-24 md:py-32">
      <div className="container-page">
        <SectionHeader id="agentic-title" index="04" eyebrow={t.agentic.eyebrow} title={t.agentic.title} />

        <h3 className="eyebrow">{harness.title}</h3>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-soft">{harness.intro}</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {harness.items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 80}>
              <div className="panel h-full border-t-4 p-5" style={{ borderTopColor: STEP_COLORS[i] }}>
                <p className="font-display text-lg leading-snug font-bold">{item.title}</p>
                <p className="mt-2 leading-relaxed text-soft">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 font-medium">{harness.proof}</p>

        <h3 className="eyebrow mt-16 mb-6">{flow.title}</h3>
        {/* Workflow: a column on small screens, one row from lg up */}
        <ol aria-label={flow.label} className="grid gap-8 lg:grid-cols-6 lg:gap-6">
          {flow.steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 80} className="relative">
              <div className="panel h-full border-t-4 p-4" style={{ borderTopColor: STEP_COLORS[i] }}>
                <span className="font-mono text-[11px] text-muted">0{i + 1}</span>
                <p className="mt-2 font-display text-base leading-snug font-bold">{step.title}</p>
                {step.detail && <p className="mt-1 font-mono text-xs text-accent">{step.detail}</p>}
              </div>
              {i < flow.steps.length - 1 && (
                <ArrowDown
                  aria-hidden
                  width={16}
                  height={16}
                  className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-muted lg:top-1/2 lg:-right-5 lg:bottom-auto lg:left-auto lg:translate-x-0 lg:-translate-y-1/2 lg:-rotate-90"
                />
              )}
            </Reveal>
          ))}
        </ol>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">
          <Reveal className="min-w-0">
            <CodeWindow filename=".claude/skills/start-ticket/SKILL.md" lines={lines} wrap />
          </Reveal>

          <Reveal delay={150}>
            <p className="font-mono text-xs tracking-[0.12em] text-muted uppercase">{proof.label}</p>
            <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-line py-6">
              {proof.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-sm text-soft">{stat.label}</dt>
                  <dd className="font-display text-5xl font-extrabold tracking-tight text-primary tabular-nums md:text-6xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-lg leading-relaxed font-medium">{t.agentic.conclusion}</p>
            <p className="chip mt-6 inline-block">{t.agentic.training}</p>
          </Reveal>
        </div>

        <h3 className="eyebrow mt-16">{t.agentic.toolsLabel}</h3>
        <ul className="mt-5 flex flex-wrap gap-2">
          {t.skills.steps.flatMap((step) => step.tools).map((tool) => (
            <li key={tool} className="chip">
              {tool}
            </li>
          ))}
        </ul>
        <a
          href={site.sourceCode}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block font-medium text-accent underline underline-offset-4"
        >
          {t.agentic.sourceLabel}
        </a>
      </div>
      <div className="mt-16">
        <Stack />
      </div>
    </section>
  );
}
