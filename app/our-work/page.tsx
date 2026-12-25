import type { Metadata } from 'next';
import {
  Button,
  Container,
  Eyebrow,
  Figure,
  Section,
  SectionHead,
  Tag,
  TextLink,
} from '@/components/ui';
import { annualCycle, calendar, photos, programmes } from '@/lib/content';
import type { CalendarStatus } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Our Work',
  description:
    'The four core programmes of MHF: education access, vocational skills, Girls Real Life Talk with Moji, and orphanage and community care, plus the full programme calendar.',
};

export default function OurWorkPage() {
  return (
    <>
      {/* ---------------- Masthead ---------------- */}
      <section className="border-b border-rule bg-paper">
        <Container className="py-18 sm:py-20 lg:py-24">
          <Eyebrow>Our work</Eyebrow>
          <h1 className="mt-6 max-w-[20ch] text-balance text-5xl text-navy sm:text-6xl">
            Four programmes for teenage girls in Lagos.
          </h1>
          <div className="mt-10 grid gap-x-12 gap-y-6 lg:grid-cols-12">
            <p className="text-lg leading-relaxed text-ink-soft lg:col-span-7">
              Each programme addresses a specific barrier: the cost of school materials,
              the lack of a marketable skill, having no one to talk to, and hardship at
              home.
            </p>
            <p className="text-[1.02rem] leading-relaxed text-ink-soft lg:col-span-5 lg:pt-1">
              They run to a fixed calendar in schools, orphanage homes and communities
              across Lagos.
            </p>
          </div>
        </Container>
      </section>

      {/* ---------------- Programmes ---------------- */}
      <Section tone="paper">
        <Container>
          <div className="space-y-20 lg:space-y-28">
            {programmes.map((programme, i) => (
              <article
                key={programme.id}
                id={programme.id}
                className="grid scroll-mt-28 gap-x-12 gap-y-8 border-t border-rule pt-10 lg:grid-cols-12"
              >
                <div className={`lg:col-span-7 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <span className="font-[family-name:var(--font-display)] text-sm tracking-[0.1em] text-sage-deep">
                    Programme {programme.index}
                  </span>
                  <h2 className="mt-4 max-w-[18ch] text-balance text-3xl text-navy sm:text-4xl">
                    {programme.title}
                  </h2>
                  <div className="prose-mhf mt-6 max-w-[60ch] text-[1.02rem] leading-relaxed text-ink-soft">
                    {programme.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <ul className="mt-7 flex flex-wrap gap-2">
                    {programme.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </ul>
                </div>

                <div className={`lg:col-span-5 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <Figure
                    photo={programme.photo}
                    ratio="5/4"
                    sizes="(min-width: 1024px) 40vw, 100vw"
                  />
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* ---------------- The annual cycle ---------------- */}
      <Section tone="sage" rule id="calendar" className="scroll-mt-20">
        <Container>
          <SectionHead
            eyebrow="The annual cycle"
            title="The same four dates, every year"
            aside={
              <p>
                These four dates stay fixed from year to year. Everything in the calendar
                below is a dated instance of one of them.
              </p>
            }
          />

          <dl className="mt-14 grid gap-px overflow-hidden rounded-sm border border-sage/50 bg-sage/50 sm:grid-cols-2 lg:grid-cols-4">
            {annualCycle.map((item) => (
              <div key={item.title} className="bg-paper p-7">
                <dt>
                  <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-sage-deep">
                    {item.when}
                  </span>
                  <span className="mt-3 block font-[family-name:var(--font-display)] text-lg font-semibold text-navy">
                    {item.title}
                  </span>
                </dt>
                <dd className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">{item.note}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      {/* ---------------- Dated calendar ---------------- */}
      <Section tone="paper" rule>
        <Container>
          <SectionHead
            eyebrow="Programme calendar"
            title="The full calendar"
            aside={
              <p>
                Dates for the coming year are confirmed close to the month. Get in touch if
                you want to join one or fund it.
              </p>
            }
          />

          <div className="mt-14">
            {calendar.map((year) => (
              <div
                key={year.year}
                className="grid gap-x-12 gap-y-6 border-t border-rule py-10 lg:grid-cols-12"
              >
                <div className="lg:col-span-3">
                  <p className="font-[family-name:var(--font-display)] text-4xl leading-none text-navy lg:sticky lg:top-28">
                    {year.year}
                    <span className="mt-2 block font-[family-name:var(--font-sans)] text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-sage-deep">
                      {year.note}
                    </span>
                  </p>
                </div>

                <ol className="lg:col-span-9">
                  {year.entries.map((entry) => (
                    <li
                      key={`${year.year}-${entry.title}-${entry.when}`}
                      className="grid gap-x-8 gap-y-2 border-b border-rule py-6 first:pt-0 sm:grid-cols-12"
                    >
                      <p className="text-[0.76rem] font-semibold uppercase tracking-[0.12em] text-navy sm:col-span-3 sm:pt-1">
                        {entry.when}
                      </p>
                      <div className="sm:col-span-7">
                        <h3 className="text-xl text-navy">{entry.title}</h3>
                        <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-soft">
                          {entry.description}
                        </p>
                      </div>
                      <div className="sm:col-span-2 sm:justify-self-end sm:pt-1">
                        <StatusPill status={entry.status} />
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ---------------- Past events ---------------- */}
      <Section tone="sand" rule>
        <Container>
          <SectionHead
            eyebrow="Past events"
            title="Community engagement"
            aside={
              <>
                <p>Photographs from previous outreaches, trainings and anniversaries.</p>
                <p className="mt-6">
                  <TextLink href="/gallery/">Open the full gallery</TextLink>
                </p>
              </>
            }
          />

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <Figure photo={photos.packs} ratio="4/3" />
            <Figure photo={photos.anniversary2025} ratio="4/3" />
            <Figure photo={photos.anniversary2026} ratio="4/3" />
            <Figure photo={photos.bakingTable} ratio="4/3" />
            <Figure photo={photos.giveaway} ratio="4/3" />
            <Figure photo={photos.partnership} ratio="4/3" />
            <Figure photo={photos.anniversary2026c} ratio="4/3" />
            <Figure photo={photos.principal} ratio="4/3" />
          </div>
        </Container>
      </Section>

      {/* ---------------- CTA ---------------- */}
      <Section tone="navy">
        <Container>
          <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
            <h2 className="text-balance text-4xl text-white sm:text-5xl lg:col-span-6">
              Support a specific programme.
            </h2>
            <div className="lg:col-span-6 lg:pt-2">
              <p className="text-lg leading-relaxed text-paper/75">
                Sponsors can fund a single intake, volunteers can join a single outreach,
                and partners can offer a school, a venue or a skill we do not have.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/support/">Support our mission</Button>
                <Button href="/support/#volunteer" variant="ghost">
                  Apply to volunteer
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

function StatusPill({ status }: { status: CalendarStatus }) {
  const styles: Record<CalendarStatus, string> = {
    completed: 'bg-sage-pale text-sage-deep',
    upcoming: 'bg-accent/10 text-accent-deep',
    rolling: 'bg-navy/8 text-navy',
  };
  const label: Record<CalendarStatus, string> = {
    completed: 'Completed',
    upcoming: 'Upcoming',
    rolling: 'Rolling',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[0.64rem] font-semibold uppercase tracking-[0.1em] ${styles[status]}`}
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />
      {label[status]}
    </span>
  );
}
