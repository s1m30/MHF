import type { Metadata } from 'next';
import {
  Button,
  Container,
  Eyebrow,
  Figure,
  Rule,
  Section,
  SectionHead,
} from '@/components/ui';
import { codeOfConduct, photos } from '@/lib/content';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Who the Mojisola Helping Hands Foundation is, what it works on, and the code of conduct everyone who works with us commits to.',
};

export default function AboutPage() {
  return (
    <>
      <PageMasthead />

      {/* ---------------- Story ---------------- */}
      <Section tone="paper">
        <Container>
          <div className="grid gap-x-12 gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Eyebrow>Our story</Eyebrow>
              <div className="prose-mhf mt-6 text-[1.05rem] leading-relaxed text-ink-soft">
                <p className="text-xl leading-relaxed text-ink">
                  Mojisola Helping Hands Foundation is a non-profit organization dedicated
                  to empowering youngsters and supporting vulnerable individuals through
                  education, skill training, mentorship, outreach, and humanitarian aid.
                </p>
                <p className="mt-5">
                  We work in underserved communities in Lagos: secondary schools, orphanage
                  homes, and neighbourhoods where elderly and disabled residents get little
                  support.
                </p>
                <p>
                  A single visit does not achieve much on its own, so the programmes run to
                  a fixed annual calendar and return to the same schools and homes each
                  year. A girl who receives sanitary packs at the February outreach can
                  come to a Real Life Talk session later in the year, and join the skills
                  training in July.
                </p>
                <p>
                  Volunteers carry out most of the work.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Figure
                photo={photos.anniversary2025}
                ratio="3/4"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------------- Vision & mission ---------------- */}
      <Section tone="sand" rule>
        <Container>
          <SectionHead eyebrow="Vision & mission" title="Vision and mission" />

          <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-rule bg-rule lg:grid-cols-2">
            <div className="bg-navy-deep p-9 text-paper sm:p-12">
              <Eyebrow tone="light">Our vision</Eyebrow>
              <p className="mt-6 text-xl leading-relaxed text-paper/90 sm:text-2xl">
                To empower the girl child through entrepreneurship skills, education, and
                mentorship, to foster self-reliance, confidence, and long-term resilience.
              </p>
            </div>

            <div className="bg-white p-9 sm:p-12">
              <Eyebrow>Our mission</Eyebrow>
              <ol className="mt-6 space-y-6">
                {[
                  'To inspire, educate, and empower teenage girls through skills development, inspirational programs, and safe spaces that equip them to make confident choices and build a brighter future.',
                  'To enable mentorship, skills training, emotional guidance, and humanitarian outreach that restores dignity, strengthens confidence, and drives lasting positive change within communities.',
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="mt-1 font-[family-name:var(--font-display)] text-sm text-sage-deep">
                      0{i + 1}
                    </span>
                    <span className="text-[1.05rem] leading-relaxed text-ink-soft">{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------------- Code of conduct ---------------- */}
      <Section tone="paper" rule>
        <Container>
          <SectionHead
            eyebrow="Non-negotiable"
            title="Code of conduct"
            aside={
              <p>
                Everyone who works, volunteers or partners with MHF commits to these five
                before setting foot on an outreach.
              </p>
            }
          />

          <ol className="mt-14 grid gap-px overflow-hidden rounded-sm border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-5">
            {codeOfConduct.map((item) => (
              <li key={item.numeral} className="bg-white p-7">
                <span className="block font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.1em] text-sage-deep">
                  {item.numeral}
                </span>
                <span className="mt-3 block text-[1.02rem] text-navy">{item.text}</span>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* ---------------- Team ---------------- */}
      <Section tone="sand" rule>
        <Container>
          <SectionHead
            eyebrow="The team"
            title="Who runs the programmes"
            aside={
              <p>
                Outreach coordination, training facilitation, counselling support and
                community engagement are all carried out by volunteers.
              </p>
            }
          />

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <Figure photo={photos.teamBlack} ratio="4/3" />
            <Figure photo={photos.teamSelfie} ratio="4/3" />
            <Figure photo={photos.anniversary2026} ratio="4/3" />
          </div>

          <Rule className="mt-14" />

          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/support/#volunteer" variant="navy">
              Join the team
            </Button>
            <Button href="/our-work/" variant="outline">
              See what we run
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}

function PageMasthead() {
  return (
    <section className="border-b border-rule bg-paper">
      <Container className="py-18 sm:py-20 lg:py-24">
        <Eyebrow>About</Eyebrow>
        <h1 className="mt-6 max-w-[18ch] text-balance text-5xl text-navy sm:text-6xl">
          A volunteer-run foundation in Ogudu, Lagos.
        </h1>
      </Container>
    </section>
  );
}
