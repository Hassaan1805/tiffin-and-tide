import { FinalCta } from "@/components/home/final-cta";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const { about, brand } = siteConfig;

export const metadata = pageMetadata({
  title: "About",
  description: t(about.intro),
  path: "/about",
  image: about.image,
});

export default function AboutPage() {
  const [first, ...rest] = about.paragraphs;
  return (
    <>
      <Section spacing="default">
        <Container size="wide" className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6 lg:pt-8">
            <Heading
              as="h1"
              eyebrow={brand.foundedYear ? `Since ${brand.foundedYear}` : "About"}
              title={t(about.title)}
              lead={t(about.intro)}
            />
          </div>
          <Photo
            image={about.image}
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            aspect="aspect-[4/3]"
            className="rounded-lg lg:col-span-6"
          />
        </Container>
      </Section>

      <Section tone="alt" aria-label="Our story">
        <Container size="narrow" className="flex flex-col gap-6">
          {/* Drop cap on the opening paragraph: a small editorial touch. */}
          <p className="text-lead first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-display first-letter:text-[4.5rem] first-letter:leading-[0.8] first-letter:text-primary">
            {t(first)}
          </p>
          {rest.map((p, i) => (
            <p key={i} className="text-muted">
              {t(p)}
            </p>
          ))}
        </Container>
      </Section>

      {about.values.length > 0 && (
        <Section aria-labelledby="values-title">
          <Container>
            <Heading id="values-title" eyebrow={t(about.valuesHeading.eyebrow)} title={t(about.valuesHeading.title)} className="mb-12" />
            <ol className="grid gap-10 md:grid-cols-3 md:gap-12">
              {about.values.map((v, i) => (
                <li key={i}>
                  <Reveal delay={i * 0.06} className="flex flex-col gap-3 border-t-2 border-text pt-5">
                    <span className="font-display text-h2 text-primary tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="text-h3">{t(v.title)}</h3>
                    <p className="text-muted">{t(v.body)}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </Container>
        </Section>
      )}

      {about.team.length > 0 && (
        <Section tone="alt" spacing="sm" aria-labelledby="team-title">
          <Container className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <Heading id="team-title" eyebrow={t(about.teamHeading.eyebrow)} title={t(about.teamHeading.title)} size="h3" className="lg:col-span-4" />
            <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-8">
              {about.team.map((m) => (
                <li key={m.name} className="flex flex-col gap-3">
                  {m.image && <Photo image={m.image} sizes="(min-width: 640px) 20vw, 45vw" aspect="aspect-[4/5]" className="rounded-md" />}
                  <div>
                    <p className="font-display text-h4">{m.name}</p>
                    <p className="text-small text-muted">{t(m.role)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      <FinalCta />
    </>
  );
}
