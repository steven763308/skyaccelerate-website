import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SectionHeading, Eyebrow, Chevron, Arrow, ViewAllLink } from "@/components/Bits";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { HomeHero } from "@/components/HomeHero";
import { getSiteContent, isPublishedArticle } from "@/lib/site-content";
import type { Locale } from "@/i18n/routing";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations();
  const { processSteps, differentiators, timeline, caseReviews, insightPlaceholders, company } =
    await getSiteContent(locale as Locale);

  return (
    <>
      {/* SECTION 1 — HERO / COVER BANNER */}
      <HomeHero />

      {/* SECTION 2 — INTRODUCTION */}
      <section className="section-pad">
        <div className="container-content grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <Eyebrow>{t("HomePage.intro.eyebrow")}</Eyebrow>
            <h2 className="text-3xl md:text-[2.625rem] md:leading-[1.1] mt-5">
              {t("HomePage.intro.title")}
            </h2>
          </div>
          <Reveal className="md:col-span-7 md:col-start-6 md:pt-9" delay={0.1}>
            <p className="text-lg md:text-xl leading-relaxed text-ink-soft">
              {t("HomePage.intro.body")}
            </p>
          </Reveal>
        </div>
      </section>

      {/* SECTION 3 — CORE EXPERTISE (asymmetric editorial layout, not a card grid) */}
      <section className="section-pad bg-paper-dim border-y border-steel-line">
        <div className="container-content grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <SectionHeading
              eyebrow={t("HomePage.coreExpertise.eyebrow")}
              title={t("HomePage.coreExpertise.title")}
            />
            <p className="text-sm text-graphite leading-relaxed max-w-xs">
              {t("HomePage.coreExpertise.note")}{" "}
              <Link
                href="/cidb-advisory"
                className="text-ink border-b border-ink/30 hover:border-ink transition-colors"
              >
                {t("HomePage.coreExpertise.link")}
              </Link>
            </p>
          </div>
          <Stagger className="md:col-span-7 md:col-start-6 space-y-0">
            {(t.raw("HomePage.coreExpertise.items") as { title: string; body: string }[]).map(
              (item, i) => (
                <StaggerItem
                  key={item.title}
                  className={`flex gap-5 py-7 ${i > 0 ? "border-t border-steel-line" : "md:pt-2"}`}
                >
                  <Chevron className="h-3 w-3 mt-2" tone="steel" />
                  <div>
                    <h3 className="text-xl">{item.title}</h3>
                    <p className="text-graphite text-sm leading-relaxed mt-2">
                      {item.body}
                    </p>
                  </div>
                </StaggerItem>
              )
            )}
          </Stagger>
        </div>
      </section>

      {/* SECTION 4 — OUR APPROACH (legitimate sequence — numbering earned) */}
      <section className="section-pad">
        <div className="container-content">
          <SectionHeading
            eyebrow={t("HomePage.process.eyebrow")}
            title={t("HomePage.process.title")}
            subtitle={t("HomePage.process.subtitle")}
          />
          <Stagger className="grid sm:grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-10">
            {processSteps.map((step, i) => (
              <StaggerItem key={`${step.ref}-${i}`} className="relative border-t border-steel-line pt-6">
                {/* Short ink segment on the shared hairline marks each step. */}
                <span aria-hidden className="absolute -top-px left-0 h-px w-10 bg-ink" />
                <span className="font-serif text-[2.5rem] leading-none text-steel">
                  {step.ref}
                </span>
                <h3 className="text-lg mt-5 mb-2.5">{step.title}</h3>
                <p className="text-sm text-graphite leading-relaxed">
                  {step.body}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* SECTION 5 — WHY SKY ACCELERATE (flowing list, no boxed grid) */}
      <section className="section-pad bg-navy-800 text-paper">
        <div className="container-content">
          <SectionHeading
            eyebrow={t("HomePage.why.eyebrow")}
            title={t("HomePage.why.title")}
            light
          />
          {/* Every item carries the same top rule, so the dividers stay
              consistent on one column (mobile) and two (desktop). An odd
              last item spans both columns instead of leaving a gap. */}
          <Stagger className="grid md:grid-cols-2 gap-x-14 border-b border-paper/10">
            {differentiators.map((d, i) => (
              <StaggerItem
                key={`${d.ref}-${i}`}
                className={`flex gap-5 py-8 border-t border-paper/10 ${
                  differentiators.length % 2 === 1 && i === differentiators.length - 1
                    ? "md:col-span-2 md:max-w-[calc(50%-1.75rem)]"
                    : ""
                }`}
              >
                <Chevron className="h-3 w-3 mt-2" tone="paper" />
                <div>
                  <h3 className="text-xl mb-2">{d.title}</h3>
                  <p className="text-sm text-paper/65 leading-relaxed">
                    {d.body}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* SECTION 6 — COMPANY EVOLUTION */}
      <section className="section-pad">
        <div className="container-content">
          <SectionHeading
            eyebrow={t("HomePage.history.eyebrow")}
            title={t("HomePage.history.title")}
          />
          <Stagger className="grid md:grid-cols-3 gap-10">
            {timeline.map((tl, idx) => (
              <StaggerItem key={`${tl.year}-${idx}`} className="relative pl-6 border-l border-steel-line">
                <span className="font-serif text-sm text-graphite">
                  {tl.year}
                </span>
                <h3 className="text-lg mt-3 mb-3">{tl.title}</h3>
                <p className="text-sm text-graphite leading-relaxed">
                  {tl.body}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* SECTION 7 — CASE REVIEWS */}
      <section className="section-pad bg-paper-dim border-y border-steel-line">
        <div className="container-content">
          <div className="flex items-end justify-between flex-wrap gap-x-6 gap-y-5 mb-12 md:mb-14">
            <SectionHeading
              eyebrow={t("HomePage.caseReviews.eyebrow")}
              title={t("HomePage.caseReviews.title")}
              className=""
            />
            <ViewAllLink href="/case-reviews">{t("common.viewAll")}</ViewAllLink>
          </div>
          <Stagger className="grid md:grid-cols-2 gap-6">
            {caseReviews.slice(0, 2).map((c, idx) => (
              <StaggerItem key={`${c.ref}-${idx}`} className="h-full">
                <Link href="/case-reviews" className="card card-hover group flex h-full flex-col">
                  <h3 className="text-xl mb-3">{c.category}</h3>
                  <p className="text-[15px] text-graphite leading-relaxed">
                    {c.situation}
                  </p>
                  <div className="mt-auto pt-7 flex items-end justify-between gap-6">
                    <p className="text-xs text-graphite/70 italic">
                      {t("common.resultsVary")}
                    </p>
                    <Arrow className="text-ink/40 group-hover:text-ink" />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* SECTION 8 — INSIGHTS */}
      <section className="section-pad">
        <div className="container-content">
          <div className="flex items-end justify-between flex-wrap gap-x-6 gap-y-5 mb-12 md:mb-14">
            <SectionHeading
              eyebrow={t("HomePage.insights.eyebrow")}
              title={t("HomePage.insights.title")}
              className=""
            />
            <ViewAllLink href="/insights">{t("common.viewAll")}</ViewAllLink>
          </div>
          <Stagger className="grid md:grid-cols-3 gap-6">
            {/* Published articles first, then upcoming topics. An upcoming
                topic shows a neutral "Coming soon" tag rather than its
                internal SAG status (e.g. "Draft — Pending Verification"). */}
            {[...insightPlaceholders.filter(isPublishedArticle), ...insightPlaceholders.filter((a) => !isPublishedArticle(a))]
              .slice(0, 3)
              .map((a, i) => {
                const published = isPublishedArticle(a);
                const body = (
                  <>
                    <p className="text-[11px] font-medium tracking-wide2 uppercase text-graphite">
                      {a.category}
                    </p>
                    <h3 className="text-lg leading-snug mt-4">{a.title}</h3>
                    <div className="mt-auto pt-8 flex items-center justify-between">
                      {published ? (
                        <span className="text-xs font-medium tracking-wide2 uppercase text-ink">
                          {t("InsightsPage.readArticle")}
                        </span>
                      ) : (
                        <span className="text-[11px] tracking-wide2 uppercase text-steel border border-steel-line px-2.5 py-1">
                          {t("InsightsPage.upcoming.eyebrow")}
                        </span>
                      )}
                      {published && <Arrow className="text-ink/40 group-hover:text-ink" />}
                    </div>
                  </>
                );
                return (
                  <StaggerItem key={a.slug || a.ref || i} className="h-full">
                    {published ? (
                      <Link href={`/insights/${a.slug}`} className="card card-hover group flex h-full flex-col">
                        {body}
                      </Link>
                    ) : (
                      <div className="card flex h-full flex-col">{body}</div>
                    )}
                  </StaggerItem>
                );
              })}
          </Stagger>
        </div>
      </section>

      {/* SECTION 9 — FINAL CTA */}
      <section className="relative bg-navy-800 text-paper overflow-hidden">
        <span
          aria-hidden
          className="pointer-events-none absolute -right-28 -bottom-40 h-[460px] w-[460px] bg-paper/[0.035] mark-chevron"
        />
        <Reveal className="container-content relative py-24 md:py-32 text-center">
          <Chevron className="h-3 w-3" tone="steel" />
          <h2 className="text-3xl md:text-[2.75rem] md:leading-[1.1] max-w-2xl mx-auto mt-6">
            {t("HomePage.finalCta.title")}
          </h2>
          <p className="text-paper/70 text-[17px] mt-6 max-w-xl mx-auto leading-relaxed">
            {t("HomePage.finalCta.body")}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-light group">
              {t("common.requestConsultation")}
              <Arrow />
            </Link>
            <a
              href={company.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light"
            >
              {t("common.whatsappOurTeam")}
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
