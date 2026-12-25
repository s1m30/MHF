/* ==========================================================================
   All site copy, photographs and captions live here.
   Edit this file to change the site's content — the pages read from it.
   ========================================================================== */

export const org = {
  name: 'Mojisola Helping Hands Foundation',
  shortName: 'MHF',
  tagline: 'Support, Educate & Empower Girls',
  strapline: 'Raising Confident Girls • Restoring Hope • Empowering Lives',
  phone: '+234 916 749 9411',
  phoneHref: 'tel:+2349167499411',
  whatsapp: 'https://wa.me/2349167499411',
  address: ['5A, Adebayo Ogunrombi Close,', 'Ogudu GRA, Lagos, Nigeria'],
  city: 'Lagos, Nigeria',
} as const;

/** Pre-filled WhatsApp link. Keeps enquiries legible on the foundation's side. */
export function whatsappLink(message: string): string {
  return `${org.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/our-work/', label: 'Our Work' },
  { href: '/gallery/', label: 'Gallery' },
  { href: '/support/', label: 'Support Us' },
] as const;

/* --- Photographs ---------------------------------------------------------
   Every photograph used on the site is registered here with its caption and
   alt text, so a caption only ever has to be corrected in one place.
   -------------------------------------------------------------------------- */

export type Photo = {
  src: string;
  alt: string;
  caption: string;
  /** Gallery filter groups this photo belongs to. */
  tags: PhotoTag[];
  width: number;
  height: number;
};

export type PhotoTag = 'outreach' | 'skills' | 'community' | 'team';

export const photoTags: { id: PhotoTag | 'all'; label: string }[] = [
  { id: 'all', label: 'All photographs' },
  { id: 'outreach', label: 'School outreach' },
  { id: 'skills', label: 'Skills training' },
  { id: 'community', label: 'Community care' },
  { id: 'team', label: 'Team & anniversaries' },
];

export const photos = {
  packs: {
    src: '/images/outreach-4.jpg',
    alt: 'Students holding sanitary packs above their heads during a school outreach',
    caption: 'Sanitary packs distributed after a Girls School Outreach session',
    tags: ['outreach'],
    width: 1280,
    height: 879,
  },
  books: {
    src: '/images/outreach-1.jpg',
    alt: 'MHF volunteers and students holding donated exercise books in a classroom',
    caption: 'Exercise books and learning materials handed over at a school support visit',
    tags: ['outreach'],
    width: 1280,
    height: 960,
  },
  principal: {
    src: '/images/outreach-2.jpg',
    alt: 'MHF volunteers standing with a school principal after a courtesy visit',
    caption: 'Courtesy visit to school leadership ahead of an outreach',
    tags: ['outreach', 'team'],
    width: 960,
    height: 1280,
  },
  handsUp: {
    src: '/images/outreach-3.jpg',
    alt: 'An MHF facilitator leading a discussion with students whose hands are raised',
    caption: 'A Real Life Talk session in progress',
    tags: ['outreach'],
    width: 960,
    height: 1280,
  },
  classroom: {
    src: '/images/outreach-5.jpg',
    alt: 'A facilitator addressing a full classroom of secondary school girls',
    caption: 'An awareness session at a Lagos State secondary school',
    tags: ['outreach'],
    width: 1280,
    height: 960,
  },
  desks: {
    src: '/images/outreach-6.jpg',
    alt: 'A classroom of students in green uniforms writing at their desks',
    caption: 'Students taking notes through the session',
    tags: ['outreach'],
    width: 1280,
    height: 960,
  },
  baking: {
    src: '/images/baking-1.jpg',
    alt: 'A trainee in an apron whisking batter during a baking session',
    caption: 'Baking module in session during Summer Training',
    tags: ['skills'],
    width: 720,
    height: 1280,
  },
  giveaway: {
    src: '/images/giveaway-2026.jpg',
    alt: 'Volunteers standing together outdoors at the end-of-year community giveaway',
    caption: 'End of Year Community Giveaway, December 2026',
    tags: ['community', 'team'],
    width: 960,
    height: 1280,
  },
  anniversary2025: {
    src: '/images/anniversary-2025.jpg',
    alt: 'MHF founder with young beneficiaries on a lawn at the 2025 anniversary',
    caption: 'MHF Anniversary, 2025',
    tags: ['team', 'community'],
    width: 960,
    height: 1280,
  },
  anniversary2026: {
    src: '/images/anniversary-2026-1.jpg',
    alt: 'Group photo at the 2026 anniversary gathering with MHF hand fans',
    caption: 'Anniversary gathering, 2026',
    tags: ['team'],
    width: 1080,
    height: 810,
  },
  anniversary2026b: {
    src: '/images/anniversary-2026-2.jpg',
    alt: 'Two attendees holding MHF hand fans at the 2026 anniversary',
    caption: 'Guests arriving at the 2026 anniversary',
    tags: ['team'],
    width: 810,
    height: 1080,
  },
  teamBlack: {
    src: '/images/team-1.jpg',
    alt: 'Four volunteers in black MHF T-shirts posing together',
    caption: 'Volunteers in MHF shirts',
    tags: ['team'],
    width: 462,
    height: 452,
  },
  teamSelfie: {
    src: '/images/team-2.jpg',
    alt: 'Four MHF volunteers smiling together in a selfie after an outreach',
    caption: 'Volunteers after an outreach',
    tags: ['team', 'outreach'],
    width: 1280,
    height: 967,
  },
  bakingTable: {
    src: '/images/baking-3.jpg',
    alt: 'Trainees gathered around a table laid with waffles, puff-puff, doughnuts and cupcakes',
    caption: 'Everything baked in one Summer Training session, laid out at the end of the day',
    tags: ['skills'],
    width: 1350,
    height: 1800,
  },
  partnership: {
    src: '/images/partnership-2026.jpg',
    alt: 'An MHF volunteer with two members of the Three Friends Initiative in front of their outreach banner',
    caption: 'A joint outreach with the Three Friends Initiative, December 2026',
    tags: ['community', 'team'],
    width: 768,
    height: 1024,
  },
  teamMeeting: {
    src: '/images/team-meeting.jpg',
    alt: 'Guests seated around a table outdoors while a man stands and speaks to the group',
    caption: 'Remarks to the group at the 2026 anniversary gathering',
    tags: ['team'],
    width: 1350,
    height: 1800,
  },
  anniversary2026c: {
    src: '/images/anniversary-2026-3.jpg',
    alt: 'Two women holding MHF hand fans, one wearing an MHF shirt',
    caption: 'At the 2026 anniversary gathering',
    tags: ['team'],
    width: 810,
    height: 1080,
  },
  anniversary2026d: {
    src: '/images/anniversary-2026-4.jpg',
    alt: 'Two guests seated at the refreshments table holding MHF hand fans',
    caption: 'Guests at the refreshments table, 2026 anniversary',
    tags: ['team'],
    width: 810,
    height: 1080,
  },
  anniversary2026e: {
    src: '/images/anniversary-2026-5.jpg',
    alt: 'Two young guests holding MHF hand fans at an outdoor table',
    caption: 'Younger guests at the 2026 anniversary',
    tags: ['team'],
    width: 810,
    height: 1080,
  },
} satisfies Record<string, Photo>;

export const galleryPhotos: Photo[] = [
  photos.packs,
  photos.books,
  photos.handsUp,
  photos.classroom,
  photos.desks,
  photos.principal,
  photos.baking,
  photos.bakingTable,
  photos.giveaway,
  photos.partnership,
  photos.anniversary2025,
  photos.anniversary2026,
  photos.anniversary2026b,
  photos.anniversary2026c,
  photos.anniversary2026d,
  photos.anniversary2026e,
  photos.teamMeeting,
  photos.teamBlack,
  photos.teamSelfie,
];

/* --- Programmes ----------------------------------------------------------- */

export type Programme = {
  id: string;
  index: string;
  title: string;
  summary: string;
  body: string[];
  tags: string[];
  photo: Photo;
};

export const programmes: Programme[] = [
  {
    id: 'education',
    index: '01',
    title: 'Education Access & School Support',
    summary:
      'School materials, academic support, mentorship and targeted outreach for teenage girls in underserved communities.',
    body: [
      'Opening access to quality education for teenage girls by providing school materials, academic support, mentorship, and targeted school outreach, especially within underserved communities.',
      'In practice this means supplying exercise books, pens and school bags, working with students who have fallen behind, and staying in contact with their schools between visits.',
    ],
    tags: ['School materials', 'Academic support', 'Mentorship', 'School outreach'],
    photo: photos.books,
  },
  {
    id: 'vocational',
    index: '02',
    title: 'Vocational Skills & Girls Empowerment',
    summary:
      'Practical, income-generating trades that move a young woman towards financial independence.',
    body: [
      'Delivering practical vocational and entrepreneurial skills training to equip teenage girls and young women with income-generating skills, promoting financial independence and long-term self-reliance.',
      'The summer intake covers baking, catering and small-business basics. Trainees leave with a skill they can earn from locally.',
    ],
    tags: ['Baking & catering', 'Enterprise basics', 'Summer training', 'Self-reliance'],
    photo: photos.baking,
  },
  {
    id: 'real-life-talk',
    index: '03',
    title: 'Girls Real Life Talk with Moji & Emotional Wellness',
    summary:
      'Counselling, mentorship and life-skills education in a space built for honest conversation.',
    body: [
      'Creating safe, supportive spaces for teenage girls to receive counseling, mentorship, inspirational guidance, and life-skills education through monthly discussions, awareness sessions, and personal development programs.',
      'Sessions usually cover self-worth, bullying and menstrual hygiene. Sanitary packs are distributed afterwards.',
    ],
    tags: ['Counselling', 'Monthly sessions', 'Menstrual hygiene', 'Life skills'],
    photo: photos.handsUp,
  },
  {
    id: 'community-care',
    index: '04',
    title: 'Orphanage & Community Care',
    summary:
      'Food items, welfare packages and compassionate visits to orphanage homes and vulnerable households.',
    body: [
      'Supporting orphanage homes and vulnerable communities through the provision of food items, welfare packages, and compassionate visits aimed at restoring dignity, emotional wellbeing, and hope.',
      'Street Compassion runs alongside this every quarter, reaching elderly and disabled people in the same communities.',
    ],
    tags: ['Food items', 'Welfare packages', 'Orphanage visits', 'Elderly & disabled care'],
    photo: photos.giveaway,
  },
];

/* --- The recurring annual cycle ------------------------------------------- */

export const annualCycle = [
  { when: 'February', title: 'Girls School Outreach', note: 'Self-worth, bullying, and menstrual hygiene.' },
  { when: 'May', title: 'Orphanage Outreach', note: 'Food, clothing, and emotional care.' },
  { when: 'July – August', title: 'Summer Training', note: 'Skill acquisition & empowerment.' },
  { when: 'Quarterly', title: 'Street Compassion', note: 'Elderly & disabled care.' },
] as const;

/* --- Dated calendar -------------------------------------------------------
   To add an event, add an entry to the relevant year. Status drives the label:
   'upcoming' | 'completed' | 'rolling'.
   -------------------------------------------------------------------------- */

export type CalendarStatus = 'upcoming' | 'completed' | 'rolling';

export type CalendarEntry = {
  when: string;
  title: string;
  description: string;
  status: CalendarStatus;
};

export type CalendarYear = {
  year: string;
  note: string;
  entries: CalendarEntry[];
};

export const calendar: CalendarYear[] = [
  {
    year: '2027',
    note: 'Upcoming',
    entries: [
      {
        when: 'February 2027',
        title: 'Girls School Outreach',
        description:
          'Self-worth, bullying and menstrual hygiene sessions across partner secondary schools in Lagos, with sanitary packs distributed on the day.',
        status: 'upcoming',
      },
      {
        when: 'May 2027',
        title: 'Orphanage Outreach',
        description:
          'Food, clothing and emotional care delivered to orphanage homes, with a full day spent on site rather than a drop-off.',
        status: 'upcoming',
      },
      {
        when: 'July – August 2027',
        title: 'Summer Training Intake',
        description:
          'Six weeks of vocational and entrepreneurial skills training in baking, catering and small-business fundamentals, for teenage girls and young women.',
        status: 'upcoming',
      },
      {
        when: 'Every quarter',
        title: 'Street Compassion',
        description:
          'Welfare packages and visits for elderly and disabled neighbours, run four times through the year.',
        status: 'rolling',
      },
      {
        when: 'Monthly',
        title: 'Girls Real Life Talk with Moji',
        description:
          'Counselling and life-skills conversations held every month, in school halls and community spaces.',
        status: 'rolling',
      },
    ],
  },
  {
    year: '2026',
    note: 'Completed',
    entries: [
      {
        when: 'December 2026',
        title: 'End of Year Community Giveaway',
        description:
          'Our closing outreach of the year, distributing food and welfare items to households around the community, run alongside the Three Friends Initiative.',
        status: 'completed',
      },
      {
        when: '2026',
        title: 'MHF Anniversary Gathering',
        description:
          'Volunteers, beneficiaries and families together to mark another year of the foundation.',
        status: 'completed',
      },
      {
        when: 'July – August 2026',
        title: 'Summer Training',
        description:
          'Baking and catering skills training, finishing with trainees producing and selling their own first batch.',
        status: 'completed',
      },
      {
        when: 'May 2026',
        title: 'Orphanage Outreach',
        description: 'Food, clothing and emotional care for orphanage homes in Lagos.',
        status: 'completed',
      },
      {
        when: 'February 2026',
        title: 'Girls School Outreach',
        description:
          'School sessions on self-worth, bullying and menstrual hygiene, with sanitary packs and learning materials handed out.',
        status: 'completed',
      },
    ],
  },
  {
    year: '2025',
    note: 'Completed',
    entries: [
      {
        when: '2025',
        title: 'MHF Anniversary',
        description: 'Team and beneficiaries gathered to mark the foundation’s anniversary.',
        status: 'completed',
      },
      {
        when: '2025',
        title: 'School Support Visits',
        description:
          'Exercise books, pens and learning materials delivered to students across partner schools, alongside meetings with school leadership.',
        status: 'completed',
      },
    ],
  },
];

/* --- Support -------------------------------------------------------------- */

export const sponsorBenefits = [
  'Brand exposure',
  'Certificate of appreciation',
  'Social media recognition',
  'Participation in outreach',
] as const;

export const codeOfConduct = [
  { numeral: 'i', text: 'Respect beneficiaries' },
  { numeral: 'ii', text: 'No exploitation' },
  { numeral: 'iii', text: 'Confidentiality' },
  { numeral: 'iv', text: 'Team spirit' },
  { numeral: 'v', text: 'Accountability' },
] as const;

export const inKindNeeds = [
  'Exercise books, pens, school bags and uniforms',
  'Sanitary pads and hygiene items',
  'Baking and catering equipment or ingredients',
  'Food items and welfare packages for orphanage visits',
  'Venue space, transport, printing, or a professional skill',
] as const;

/* Bank details are intentionally empty until the foundation supplies them.
   Fill in the three values below and the placeholders disappear automatically. */
export const bankDetails = {
  accountName: '',
  accountNumber: '',
  bankName: '',
} as const;

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: 'How can I donate?',
    answer:
      'By bank transfer to the account listed on this page. Card payment through a provider is being set up and will appear here as soon as it is live. If you would rather give items than money, message us and we will arrange collection or a drop-off point.',
  },
  {
    question: 'Where does my donation actually go?',
    answer:
      'Into one of the four programmes: school support, vocational training, emotional wellness, or orphanage and community care. If you want your gift tied to a particular one, say so when you message us and we will confirm it in writing.',
  },
  {
    question: 'Can I sponsor a single outreach?',
    answer:
      'Yes. Individual dates on the programme calendar can be sponsored outright, as can a single module of the summer training intake. Sponsors receive brand exposure, a certificate of appreciation, social media recognition, and an invitation to join the outreach itself.',
  },
  {
    question: 'What does volunteering involve?',
    answer:
      'Outreach coordination, training facilitation, content creation, counselling support, or community engagement on the day. We will tell you the dates and what the role involves when you get in touch. All volunteers agree to our code of conduct.',
  },
  {
    question: 'Can my school or organisation host an outreach?',
    answer:
      'We work with schools, institutions and brands that share our vision. Get in touch and we will walk through what a session at your school would look like.',
  },
];
