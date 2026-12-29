import { Reveal } from "../components/Reveal";
import { SectionHeader } from "../components/SectionHeader";
import { useI18n } from "../i18n/context";

/** How AI is used, in plain words for non-technical readers. */
export function Ai() {
  const { t } = useI18n();

  return (
    <section id="ai" aria-labelledby="ai-title" className="section-alt scroll-mt-20 py-24 md:py-32">
      <div className="container-page">
        <SectionHeader id="ai-title" index="03" eyebrow={t.ai.eyebrow} title={t.ai.title} intro={t.ai.intro} />
        <ul className="grid gap-6 md:grid-cols-3">
          {t.ai.points.map((point, i) => (
            <Reveal as="li" key={point.title} delay={i * 110}>
              <div className="panel h-full border-t-4 border-t-primary p-6">
                <h3 className="text-2xl font-extrabold">{point.title}</h3>
                <p className="mt-3 leading-relaxed text-soft">{point.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
