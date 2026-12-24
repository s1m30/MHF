import type { Metadata } from 'next';
import {
  Button,
  Container,
  Eyebrow,
  Figure,
  Section,
  SectionHead,
} from '@/components/ui';
import { FaqList } from '@/components/FaqList';
import { BankDetails } from '@/components/BankDetails';
import {
  faqs,
  inKindNeeds,
  org,
  photos,
  sponsorBenefits,
  whatsappLink,
} from '@/lib/content';

export const metadata: Metadata = {
  title: 'Support Us',
  description:
    'Volunteer, sponsor or partner with MHF. Your donation helps support our education, skills training, wellness and community care programmes across Lagos.',
};

export default function SupportPage() {
  return (
    <>
      {/* ---------------- Masthead ---------------- */}
      <section className="border-b border-rule bg-paper">
        <Container className="py-18 sm:py-20 lg:py-24">
          <Eyebrow>Support us</Eyebrow>
          <h1 className="mt-6 max-w-[20ch] text-balance text-5xl text-navy sm:text-6xl">
            Your donation will greatly help support our various programs.
          </h1>
          <div className="mt-10 grid gap-x-12 gap-y-8 lg:grid-cols-12">
            <p className="text-lg leading-relaxed text-ink-soft lg:col-span-7">
              Every contribution helps us create a greater social impact. We are always
              open for you to be part of the change.
            </p>
            <div className="flex flex-wrap items-start gap-3 lg:col-span-5 lg:justify-end lg:pt-1">
              <Button href="#give">Make a donation</Button>
              <Button href="#volunteer" variant="outline">
                Apply to volunteer
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------------- Three ways ---------------- */}
      <Section tone="paper">
        <Container>
          <SectionHead
            eyebrow="How to join & support us"
            title="Three ways to help"
            aside={
              <p>
                Pick whichever fits what you have to give: time, resources, or reach.
              </p>
            }
          />

          <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-rule bg-rule lg:grid-cols-3">
            {/* Volunteers */}
            <article id="volunteer" className="flex scroll-mt-28 flex-col bg-white p-8 sm:p-10">
              <span className="font-[family-name:var(--font-display)] text-sm tracking-[0.1em] text-sage-deep">
                01
              </span>
              <h3 className="mt-4 text-2xl text-navy">Program Volunteers</h3>
              <div className="prose-mhf mt-5 text-[0.98rem] leading-relaxed text-ink-soft">
                <p>
                  We welcome passionate volunteers to support our programs in various areas,
                  including outreach coordination, training facilitation, content creation,
                  counseling support, and community engagement.
                </p>
                <p>Join our team of volunteers and help us realize the vision of MHF.</p>
              </div>
              <div className="mt-8 pt-2">
                <Button
                  href={whatsappLink("Hello MHF, I'd like to apply to volunteer.")}
                  external
                  variant="navy"
                >
                  Apply to volunteer
                </Button>
              </div>
            </article>

            {/* Sponsors */}
            <article id="sponsors" className="flex scroll-mt-28 flex-col bg-white p-8 sm:p-10">
              <span className="font-[family-name:var(--font-display)] text-sm tracking-[0.1em] text-sage-deep">
                02
              </span>
              <h3 className="mt-4 text-2xl text-navy">Sponsors</h3>
              <p className="mt-5 text-[0.98rem] leading-relaxed text-ink-soft">
                We accept both financial and non-financial sponsorships, including funds,
                materials, services, and resources that help us carry out our mission and
                expand our impact.
              </p>

              <div className="mt-7 border-t border-rule pt-6">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-navy">
                  Benefits to sponsors
                </p>
                <ol className="mt-4 space-y-3">
                  {sponsorBenefits.map((benefit, i) => (
                    <li key={benefit} className="flex items-start gap-3 text-[0.94rem]">
                      <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-sage-pale text-[0.65rem] font-bold text-sage-deep">
                        {i + 1}
                      </span>
                      {benefit}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-auto pt-8">
                <Button
                  href={whatsappLink("Hello MHF, I'm interested in sponsoring a programme.")}
                  external
                  variant="outline"
                >
                  Become a sponsor
                </Button>
              </div>
            </article>

            {/* Partnerships */}
            <article id="partnerships" className="flex scroll-mt-28 flex-col bg-white p-8 sm:p-10">
              <span className="font-[family-name:var(--font-display)] text-sm tracking-[0.1em] text-sage-deep">
                03
              </span>
              <h3 className="mt-4 text-2xl text-navy">Partnerships &amp; Collaboration</h3>
              <div className="prose-mhf mt-5 text-[0.98rem] leading-relaxed text-ink-soft">
                <p>
                  We are open to strategic partnerships and collaborations with individuals,
                  organizations, brands, schools, and institutions that share our vision for
                  empowering teenage girls and strengthening communities.
                </p>
                <p>
                  Schools hosting an outreach, trainers lending a skill, and brands backing
                  a full programme cycle all start with the same conversation.
                </p>
              </div>
              <div className="mt-auto pt-8">
                <Button
                  href={whatsappLink("Hello MHF, I'd like to discuss a partnership.")}
                  external
                  variant="outline"
                >
                  Start a conversation
                </Button>
              </div>
            </article>
          </div>
        </Container>
      </Section>

      {/* ---------------- Give ---------------- */}
      <Section tone="sand" rule id="give" className="scroll-mt-20">
        <Container>
          <SectionHead
            eyebrow="Donate"
            title="Make a donation"
            aside={
              <p>
                Give directly by bank transfer. Card payment is being set up; until it is
                ready, a transfer reaches the programmes fastest and loses nothing to
                fees.
              </p>
            }
          />

          <div className="mt-14 grid gap-8 lg:grid-cols-12">
            <div className="rounded-sm border border-rule bg-white p-8 sm:p-10 lg:col-span-5">
              <h3 className="text-xl text-navy">Bank transfer</h3>
              <div className="mt-7">
                <BankDetails />
              </div>
              <p className="mt-8 border-t border-rule pt-6 text-[0.88rem] leading-relaxed text-ink-soft">
                Sending a transfer? Message us on{' '}
                <a
                  href={org.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy underline underline-offset-2 hover:text-accent-deep"
                >
                  WhatsApp
                </a>{' '}
                or call{' '}
                <a
                  href={org.phoneHref}
                  className="text-navy underline underline-offset-2 hover:text-accent-deep"
                >
                  {org.phone}
                </a>{' '}
                so we can acknowledge it and tell you which programme it went to.
              </p>

              {/*
                PAYSTACK HOOK
                When the Paystack account is live, install @paystack/inline-js, drop a
                client component here, and read the public key from
                NEXT_PUBLIC_PAYSTACK_KEY. Nothing else on this page needs to change.
              */}
            </div>

            <div className="rounded-sm border border-rule bg-white p-8 sm:p-10 lg:col-span-7">
              <h3 className="text-xl text-navy">Give something other than money</h3>
              <p className="mt-5 text-[0.98rem] leading-relaxed text-ink-soft">
                We accept non-financial sponsorship as well. The items we need most often
                are:
              </p>
              <ul className="mt-6 space-y-3">
                {inKindNeeds.map((need) => (
                  <li key={need} className="flex items-start gap-3 text-[0.96rem]">
                    <span
                      aria-hidden
                      className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-sage"
                    />
                    {need}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button
                  href={whatsappLink("Hello MHF, I'd like to donate items.")}
                  external
                >
                  Arrange an item donation
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------------- What giving buys ---------------- */}
      <Section tone="paper" rule>
        <Container>
          <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Figure photo={photos.packs} ratio="4/3" sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
            <div className="lg:col-span-7 lg:pt-6">
              <Eyebrow>What giving buys</Eyebrow>
              <blockquote className="mt-6 max-w-[26ch] font-[family-name:var(--font-display)] text-3xl leading-tight text-navy sm:text-4xl">
                Sanitary packs, exercise books and school bags are what we buy most often.
              </blockquote>
              <p className="mt-6 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-sage-deep">
                Girls School Outreach &bull; February
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------------- FAQ ---------------- */}
      <Section tone="sand" rule>
        <Container width="narrow">
          <Eyebrow>Questions</Eyebrow>
          <h2 className="mt-5 text-4xl text-navy sm:text-5xl">Common questions</h2>
          <div className="mt-12">
            <FaqList faqs={faqs} />
          </div>
        </Container>
      </Section>

      {/* ---------------- Contact ---------------- */}
      <Section tone="navy">
        <Container>
          <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
            <h2 className="text-balance text-4xl text-white sm:text-5xl lg:col-span-6">
              Talk to us.
            </h2>
            <div className="lg:col-span-6 lg:pt-2">
              <p className="text-lg leading-relaxed text-paper/75">
                If you have questions, call or message the foundation directly, or come
                and see us in Ogudu.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={org.phoneHref} external>
                  {org.phone}
                </Button>
                <Button href={org.whatsapp} external variant="ghost">
                  Message on WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
