import { ButtonLink } from "../components/Button";
import { ArrowUpRight } from "../components/icons";
import { Reveal } from "../components/Reveal";
import { SectionHeader } from "../components/SectionHeader";
import { site } from "../data/site";
import { useI18n } from "../i18n/context";

export function Product() {
  const { t } = useI18n();

  return (
    <section id="product" aria-labelledby="product-title" className="scroll-mt-20 py-24 md:py-32">
      <div className="container-page">
        <SectionHeader id="product-title" index="05" eyebrow={t.product.eyebrow} title={t.product.title} />

        <div className="grid items-start gap-10 md:grid-cols-[180px_1fr] md:gap-10">
          <div aria-hidden className="hidden md:block" />
          <div className="max-w-3xl">
            <Reveal>
              <p className="text-lg leading-relaxed text-soft">{t.product.text}</p>
              <ButtonLink href={site.agency} target="_blank" variant="ghost" className="mt-8" icon={<ArrowUpRight />}>
                {t.product.agency}
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
