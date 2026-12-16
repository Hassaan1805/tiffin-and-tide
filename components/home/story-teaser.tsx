import { ArrowRight } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { t } from "@/lib/i18n";

/** Asymmetric: a large photo bleeding off the left, a smaller one overlapping it, text set lower. */
export function StoryTeaser() {
  const { story } = siteConfig.home;
  const [main, detail] = story.images;

  return (
    <Section tone="alt" spacing="lg" aria-labelledby="story-title" className="overflow-hidden">
      <Container size="wide" className="grid gap-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="relative -mx-5 sm:mx-0 lg:col-span-7 lg:-ml-12">
          <Photo
            image={main}
            sizes="(min-width: 1024px) 58vw, 100vw"
            aspect="aspect-[4/3]"
            className="sm:rounded-lg lg:rounded-l-none"
          />
          <Photo
            image={detail}
            sizes="(min-width: 1024px) 20vw, 40vw"
            aspect="aspect-[4/5]"
            className="absolute right-5 -bottom-10 w-[38%] rounded-md shadow-md ring-[6px] ring-surface-2 sm:right-8 lg:-right-10 lg:-bottom-14 lg:w-[34%]"
          />
        </Reveal>

        <Reveal delay={0.06} className="flex flex-col gap-6 lg:col-span-5 lg:pt-24 lg:pl-8">
          <Heading id="story-title" eyebrow={t(story.eyebrow)} title={t(story.title)} />
          {story.body.map((p, i) => (
            <p key={i} className="max-w-[52ch] text-muted">
              {t(p)}
            </p>
          ))}
          <ButtonLink href="/about" variant="ghost" className="self-start">
            {t(story.linkLabel)}
            <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-1" aria-hidden />
          </ButtonLink>
        </Reveal>
      </Container>
    </Section>
  );
}
