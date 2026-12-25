import Link from 'next/link';
import {
  Button,
  Container,
  Eyebrow,
  Figure,
  Rule,
  Section,
  SectionHead,
  TextLink,
} from '@/components/ui';
import { annualCycle, photos, programmes } from '@/lib/content';

export default function HomePage() {
  return (
    <>
      {/* ---------------- Masthead ---------------- */}
      <section className="border-b border-rule bg-paper">
        <Container className="pb-16 pt-18 sm:pb-20 sm:pt-24 lg:pb-24 lg:pt-28">
          <Eyebrow>A non-profit foundation in Lagos, Nigeria</Eyebrow>

          <h1 className="mt-7 max-w-[17ch] text-balance text-5xl text-navy sm:text-6xl lg:text-[4.75rem]">
            Raising confident girls, restoring hope.
          </h1>

          <div className="mt-10 grid gap-x-12 gap-y-8 lg:grid-cols-12">
            <p className="prose-mhf max-w-[48ch] text-lg leading-relaxed text-ink-soft lg:col-span-7">
              We work with teenage girls and vulnerable households in Lagos, through
              education, skill training, mentorship, outreach and humanitarian aid.
            </p>
            <div className="flex flex-wrap items-start gap-3 lg:col-span-5 lg:justify-end lg:pt-1">
              <Button href="/support/">Support our mission</Button>
              <Button href="/our-work/" variant="outline">
                See our work
              </Button>
            </div>
          </div>
        </Container>

        {/* Three framed photographs — contained, captioned, never bleeding. */}
        <Container className="pb-18 sm:pb-20">
          <Rule className="mb-10" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <Figure photo={photos.packs} preload ratio="4/3" />
            <Figure photo={photos.handsUp} preload ratio="4/3" />
            <Figure photo={photos.bakingTable} ratio="4/3" className="sm:col-span-2 lg:col-span-1" />
          </div>
        </Container>
      </section>

      {/* ---------------- About ---------------- */}
      <Section tone="paper">
        <Container>
          <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>About us</Eyebrow>
              <h2 className="mt-5 max-w-[16ch] text-balance text-4xl text-navy sm:text-5xl">
                Who we are
              </h2>
            </div>

            <div className="prose-mhf lg:col-span-7">
              <p className="text-xl leading-relaxed text-ink">
                Mojisola Helping Hands Foundation is a non-profit organization dedicated to
                empowering youngsters and supporting vulnerable individuals through
                education, skill training, mentorship, outreach, and humanitarian aid.
              </p>
              <p className="mt-5 text-ink-soft">
                Most of our work is in underserved communities, where a girl’s education is
                often the first thing to go when money runs short. We supply school materials
                and sanitary packs, run skills training, and hold sessions where girls can
                talk openly. Then we go back the following year.
              </p>
              <p className="mt-7">
                <TextLink href="/about/">Read our story</TextLink>
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------------- Vision & mission ---------------- */}
      <Section tone="sand" rule>
        <Container>
          <SectionHead title="Vision and mission" />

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

      {/* ---------------- Programmes ---------------- */}
      <Section tone="paper" rule>
        <Container>
          <SectionHead
            eyebrow="What we do"
            title="Our four programmes"
            aside={
              <>
                <p>
                  School access, vocational training, counselling, and support for the
                  households around her.
                </p>
                <p className="mt-6">
                  <TextLink href="/our-work/">Explore all four</TextLink>
                </p>
              </>
            }
          />

          <ol className="mt-14 border-t border-rule">
            {programmes.map((programme) => (
              <li key={programme.id}>
                <Link
                  href={`/our-work/#${programme.id}`}
                  className="group grid gap-x-10 gap-y-2 border-b border-rule py-7 transition-colors hover:bg-white sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="font-[family-name:var(--font-display)] text-sm text-sage-deep sm:col-span-1">
                    {programme.index}
                  </span>
                  <h3 className="text-xl text-navy sm:col-span-4">{programme.title}</h3>
                  <p className="text-[0.97rem] leading-relaxed text-ink-soft sm:col-span-6">
                    {programme.summary}
                  </p>
                  <span
                    aria-hidden
                    className="text-navy transition-transform duration-200 group-hover:translate-x-1 sm:col-span-1 sm:justify-self-end"
                  >
                    &rarr;
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* ---------------- The year ---------------- */}
      <Section tone="sage">
        <Container>
          <SectionHead
            eyebrow="The calendar"
            title="The same four dates, every year"
            aside={
              <>
                <p>
                  These dates stay fixed from year to year, so a donation, a partnership or
                  a stint of volunteering can be planned around them.
                </p>
                <p className="mt-6">
                  <TextLink href="/our-work/#calendar">See the full calendar</TextLink>
                </p>
              </>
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

      {/* ---------------- From the field ---------------- */}
      <Section tone="paper" rule>
        <Container>
          <SectionHead
            eyebrow="From the field"
            title="From recent outreaches"
            aside={
              <>
                <p>Photographs from outreaches, training sessions and anniversaries.</p>
                <p className="mt-6">
                  <TextLink href="/gallery/">Open the gallery</TextLink>
                </p>
              </>
            }
          />

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <Figure photo={photos.books} ratio="1/1" sizes="(min-width: 1024px) 25vw, 50vw" />
            <Figure photo={photos.baking} ratio="1/1" sizes="(min-width: 1024px) 25vw, 50vw" />
            <Figure photo={photos.giveaway} ratio="1/1" sizes="(min-width: 1024px) 25vw, 50vw" />
            <Figure photo={photos.teamSelfie} ratio="1/1" sizes="(min-width: 1024px) 25vw, 50vw" />
          </div>
        </Container>
      </Section>

      {/* ---------------- Give ---------------- */}
      <Section tone="navy">
        <Container>
          <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
            <h2 className="text-balance text-4xl text-white sm:text-5xl lg:col-span-6">
              Your donation will greatly help support our various programs.
            </h2>
            <div className="lg:col-span-6 lg:pt-2">
              <p className="text-lg leading-relaxed text-paper/75">
                Every contribution helps us create a greater social impact. That can be
                funds, materials, services, or your time on an outreach day.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/support/#give">Make a donation</Button>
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
