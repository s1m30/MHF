import type { Metadata } from 'next';
import { Button, Container, Eyebrow, Section } from '@/components/ui';
import { GalleryGrid } from '@/components/GalleryGrid';
import { galleryPhotos } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Photographs from MHF outreaches, skills training sessions, anniversaries and community engagement across Lagos.',
};

export default function GalleryPage() {
  return (
    <>
      <section className="border-b border-rule bg-paper">
        <Container className="py-18 sm:py-20 lg:py-24">
          <Eyebrow>Gallery</Eyebrow>
          <h1 className="mt-6 max-w-[18ch] text-balance text-5xl text-navy sm:text-6xl">
            Photographs from our outreaches.
          </h1>
          <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-ink-soft">
            All photographs were taken by the team and volunteers at our events and
            outreaches. Select one to view it full size.
          </p>
        </Container>
      </section>

      <Section tone="paper">
        <Container>
          <GalleryGrid photos={galleryPhotos} />
        </Container>
      </Section>

      <Section tone="navy">
        <Container>
          <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
            <h2 className="text-balance text-4xl text-white sm:text-5xl lg:col-span-6">
              Volunteer with us.
            </h2>
            <div className="lg:col-span-6 lg:pt-2">
              <p className="text-lg leading-relaxed text-paper/75">
                Outreach days run on volunteers. Get in touch and we will let you know
                what help is needed and when.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/support/#volunteer">Apply to volunteer</Button>
                <Button href="/our-work/#calendar" variant="ghost">
                  See the calendar
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
