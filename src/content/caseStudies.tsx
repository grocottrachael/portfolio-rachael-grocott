import React from 'react';
import { C } from '../components/Shapes';

/*
 * Case studies, written to show how I work: the problem, who it's for, the
 * decisions, the details, and how it was built. A study is a list of blocks
 * so pictures can sit next to the part of the story they belong to.
 */

/* bg: the picture's own background colour, when it's already a coloured card that can be a block by itself */
/* cutout: a transparent picture with its own shadow, set on the mat without the ink stroke */
export type Img = { src: string; alt: string; w: number; h: number; bg?: string; cutout?: boolean };

export type Block =
  | { type: 'text'; eyebrow?: string; heading?: string; body: React.ReactNode }
  /* v2: a numbered chapter opener */
  | { type: 'chapter'; label?: string; heading: string; body?: React.ReactNode }
  /* v2: "How might we…" statements */
  | { type: 'hmw'; items: string[] }
  /* v2: what we first thought, and what we learned */
  | {
      type: 'pivot';
      before: { label: string; title: string; body: React.ReactNode };
      after: { label: string; title: string; body: React.ReactNode };
    }
  | { type: 'figure'; images: Img[]; caption?: string; /** screenshots: set on a mat in the project colour, with a stroke */ frame?: boolean }
  | { type: 'quote'; text: string }
  | { type: 'stats'; items: { value: string; label: string }[] }
  | { type: 'liveCharts'; caption?: string }
  | { type: 'claudeMock'; caption?: string }
  | { type: 'liveEdit'; caption?: string }
  | { type: 'liveArrow'; caption?: string }
  | { type: 'shows'; items: { title: string; body: string }[] }
  | { type: 'decisions'; eyebrow: string; heading: string; items: { title: string; body: React.ReactNode }[] }
  /* A workshop board redrawn in the site's style: themes, each with its sticky notes */
  | { type: 'notes'; groups: { label: string; notes: string[] }[]; caption?: string }
  /* A set of flat cards, numbered or not: principles, questions, findings */
  | { type: 'cards'; items: { title: string; body?: React.ReactNode; tag?: string }[]; numbered?: boolean; caption?: string }
  /* Geckoboard: a customer dashboard from before, redrawn with made-up data */
  | { type: 'dashBefore'; caption?: string }
  | { type: 'dashAfter'; caption?: string }
  /* Charts at any size: the give-way order, drawn */
  | { type: 'giveWay'; caption?: string }
  /* a button into a deeper case study, sprinkled through an overview */
  | { type: 'cta'; to: string; label: string }
  | { type: 'gallery'; eyebrow?: string; heading?: string; body?: React.ReactNode; images: Img[] };

export type CaseStudy = {
  id: string;
  title: string;
  madeFor: string;
  bg: string;
  intro: string;
  facts: { label: string; value: string }[];
  link?: { href: string; label: string };
  /* quick links into deeper studies, shown in the header */
  jumps?: { to: string; title: string; stat: string; bg: string }[];
  blocks: Block[];
  /* v2 template */
  v2?: boolean;
  /* a landing page this study belongs to: its back link goes there instead of home */
  parent?: { to: string; label: string };
  /* one line about the project, for the Next case study card */
  teaser?: string;
  hero?: Img[];
  tldr?: { points: { label: string; body: React.ReactNode }[]; stats?: { value: string; label: string }[]; images?: Img[] };
};

const knotSizes: Record<string, [number, number]> = {"tap-a-row": [918, 922], "the-key": [918, 914], "plain-words": [1600, 636], "diagrams": [1600, 697], "your-place": [918, 723], "your-size": [1392, 715], "your-hook": [918, 820], "yarns": [920, 850]};
/* A Knot a Problem image, with its size so pairs can be laid out at equal heights */
const knotBg: Record<string, string> = {"diagrams": "#a6d4a7", "plain-words": "#f1d16c", "tap-a-row": "#f1d16c", "the-key": "#f1d16c", "yarns": "#899cee", "your-hook": "#8a9ded", "your-place": "#a6d4a7", "your-size": "#8a9ded"};
const k = (name: string, alt: string): Img => ({ src: `/work/knot/${name}.webp`, alt, w: knotSizes[name][0], h: knotSizes[name][1], bg: knotBg[name] });


const smSizes: Record<string, [number, number]> = {"chips": [1700, 1015], "phone-1": [780, 1520], "phone-2": [780, 1520], "phone-3": [780, 1520], "post-008": [720, 960], "post-012": [720, 960], "post-016": [720, 960], "post-019": [720, 960]};
/* A SwatchMaker image */
const sm = (name: string, alt: string): Img => ({ src: `/work/swatchmaker/${name}.webp`, alt, w: smSizes[name][0], h: smSizes[name][1] });

const gSizes: Record<string, [number, number]> = {"default-brick": [1224, 790], "default-terracotta": [1224, 790], "default-round1": [1224, 608], "default-final": [1224, 608], "default-round2": [1224, 608], "default-round4": [1224, 608], "default-board-charts": [985, 520], "default-board-library": [670, 445], "annotate": [1560, 980], "theme-botanical": [1120, 760], "theme-chalkboard": [1120, 760], "theme-blueprint": [1120, 760], "theme-watercolor": [1120, 760], "theme-neo-brutalist": [1120, 760], "theme-comic": [1120, 760]};
/* A Graphy image: every chart here is drawn with the real Graphy SDK, on the SDK's own public npm downloads */
const crSizes: Record<string, [number, number]> = {"diary": [780, 1328], "type": [780, 986], "search": [780, 1328], "diary-tags": [780, 1328], "kitchen": [780, 1328], "progress-last": [780, 1328]};
const cr = (name: string, alt: string): Img => ({ src: `/work/crumbs/${name}.webp`, alt, w: crSizes[name][0], h: crSizes[name][1] });
/* Charts at any size: screenshots from the test bed, each card showing a chart at two small sizes */
const rSizes: Record<string, [number, number]> = {"annotated-after": [1358, 830], "annotated-before": [1358, 750], "hbar-after": [1358, 790], "hbar-before": [1358, 750], "multiline-after": [1358, 830], "stacked-after": [1358, 826], "stacked-before": [1358, 718], "testbed-before": [1530, 1304], "testbed-after": [1185, 1307]};
const r = (name: string, alt: string): Img => ({ src: `/work/graphy-responsive/${name}.webp`, alt, w: rSizes[name][0], h: rSizes[name][1] });
/* Using data to make informed growth decisions: screenshots of the dashboard, the weekly receipt and the get started page */
const dSizes: Record<string, [number, number]> = {"dashboard": [2000, 1286], "getstarted-before": [2000, 1363], "getstarted-after": [2000, 1124], "receipt-wide": [2000, 1197]};
const d = (name: string, alt: string): Img => ({ src: `/work/graphy-data/${name}.webp`, alt, w: dSizes[name][0], h: dSizes[name][1] });
const g = (name: string, alt: string): Img => ({ src: `/work/graphy/${name}.webp`, alt, w: gSizes[name][0], h: gSizes[name][1] });

export const caseStudies: CaseStudy[] = [
  {
    id: 'graphy',
    v2: true,
    teaser: 'Five years of editable, AI-native charts: the SDK, my most recent project, and the data behind it.',
    title: 'Graphy',
    madeFor: 'Currently working here',
    bg: C.accent,
    intro:
      'Editable, AI-native charts that developers and their AI agents put into their own products. I lead design at Graphy, and I’ve helped steer it through every pivot, from a web app to an SDK. This is the short version, with the full stories linked along the way.',
    facts: [
      { label: 'Role', value: 'Senior Product Designer' },
      { label: 'At Graphy', value: 'Since April 2021' },
      { label: 'The team', value: 'Seven of us: two founders, three engineers, a marketer and me' },
      { label: 'I work in', value: 'Claude, on the real SDK' },
    ],
    link: { href: 'https://graphy.dev/', label: 'Visit graphy.dev' },
    jumps: [
      { to: '/work/graphy-sdk', title: 'The SDK', stat: 'Editing charts by clicking on them, not hunting through panels', bg: C.yellow },
      { to: '/work/graphy-responsive', title: 'Charts at any size', stat: 'Keeping charts readable in small spaces, like a slide', bg: C.blue },
      { to: '/work/graphy-data', title: 'Using data for growth', stat: 'A team dashboard, and the page redesign it led to', bg: C.green },
    ],
    blocks: [
      {
        type: 'chapter',
        heading: 'The context: five years and a few pivots',
        body: (
          <>
            <p>
              When I joined, the team was building something big behind closed doors. I brought in user testing, we started small, and we followed what we learned all the way to an SDK: charts that developers, and the AI agents they build, can drop into their own products.
            </p>
            <p>As a team of seven, designing for developers meant owning the whole experience, from the editing their users get to the website that brings them in.</p>
          </>
        ),
      },
      {
        type: 'chapter',
        heading: 'Point and edit, and the default chart theme',
        body: (
          <p>
            Instead of hunting through side panels, you click any part of a chart and its controls appear right there. I built a working prototype to win buy-in, and it became one of our strongest sales demos. I also set the default look every chart starts from, in five rounds.
          </p>
        ),
      },
      {
        type: 'figure',
        images: [{ src: '/work/graphy/editor-shot.webp', alt: 'The Graphy editor: a bar chart with a bar selected and its colour and thickness controls open beside it', w: 1702, h: 920, cutout: true }],
        caption: 'Point and edit: click a bar and change it right there.',
      },
      { type: 'cta', to: '/work/graphy-sdk', label: 'Read the full SDK story' },
      {
        type: 'chapter',
        heading: 'Most recent project: charts at any size',
        body: (
          <p>
            Charts get dropped into all kinds of spaces, like a fixed-size slide, and at small sizes the chart itself was disappearing. I built a test bed of 70 real charts, then designed a fixed order for what gives way first. Passing charts went from 39 to 62.
          </p>
        ),
      },
      {
        type: 'figure',
        images: [r('testbed-after', 'The responsiveness test bed: nine charts at 375 pixels wide, each passing its target')],
        caption: 'The test bed at 375px, with my rules switched on.',
      },
      { type: 'cta', to: '/work/graphy-responsive', label: 'Read how I did it' },
      {
        type: 'chapter',
        heading: 'Day to day: using data to make growth decisions',
        body: (
          <p>
            I built a daily dashboard and a weekly receipt so the whole team knew what was working, then used what they showed to redesign our get started page. Agent docs reads rose 70% the week after.
          </p>
        ),
      },
      {
        type: 'figure',
        images: [d('dashboard', 'The Graphy SDK adoption dashboard, with a key insight and four panels of numbers')],
        caption: 'The adoption dashboard we checked every day.',
      },
      { type: 'cta', to: '/work/graphy-data', label: 'Read the data story' },
    ],
  },
  {
    id: 'graphy-sdk',
    parent: { to: '/work/graphy', label: 'Graphy' },
    v2: true,
    teaser: 'Editable, AI-native charts for developers and their AI agents. My current work.',
    title: 'Graphy SDK',
    madeFor: 'Currently working here',
    bg: C.accent,
    intro:
      'Editable, AI-native charts that developers and their AI agents put into their own products. I joined Graphy in 2021 and I’ve helped steer it through every pivot since: bringing in user testing, starting small, and now an SDK. I design its developer experience and own the design of graphy.dev.',
    facts: [
      { label: 'Role', value: 'Senior Product Designer' },
      { label: 'At Graphy', value: 'Since April 2021' },
      { label: 'The team', value: 'Seven of us: two founders, three engineers, a marketer and me' },
      { label: 'I work in', value: 'Claude, on the real SDK' },
    ],
    link: { href: 'https://graphy.dev/', label: 'Visit graphy.dev' },
    tldr: {
      points: [
        { label: 'The context', body: 'I joined a team building something big behind closed doors. I brought in user testing, we started small, and we followed what we learned all the way to an SDK for developers and their AI agents.' },
        { label: 'What I did', body: 'Point and edit: click any part of a chart and change it right there. I prototyped it off my own back, and it won over a big customer who’d built everything around side panels.' },
        { label: 'How I work', body: 'Close to customers, shipping fast and then improving. I design on the real SDK in Claude, and hand over pull requests or a spec with every edge case.' },
        { label: 'The result', body: 'Point and edit became one of our strongest sales demos, and one of our biggest customers is building it into their own product.' },
      ],
      stats: [
        { value: '5+', label: 'years at Graphy, through every pivot' },
        { value: '5', label: 'rounds to land the default theme' },
        { value: '16', label: 'published chart themes' },
        { value: '7', label: 'people on the whole team' },
      ],
      images: [
        { src: '/work/graphy/editor-shot.webp', alt: 'Point and edit: a bar chart with a bar selected and its colour and thickness controls open beside it', w: 1702, h: 920, cutout: true },
      ],
    },
    blocks: [
      {
        type: 'chapter',
        heading: 'The context: six years and a few pivots',
        body: (
          <>
            <p>
              When I joined Graphy in 2021, the team was building something big behind closed doors, without testing any of it with the people it was for. I&rsquo;d seen how much you learn from watching people use things, so I made the case for user testing and getting out into people&rsquo;s actual work, and we quickly started testing with real people, early and often.
            </p>
            <p>
              What we learned was that the project was too big. So we started small instead, with a tool that made a single chart, really easy to use and full of little delights. That naturally grew into a full product, and while we searched for product-market fit, AI changed the landscape. An SDK became the right fit: charts that developers, and the AI agents they build, can drop into their own products.
            </p>
            <p>
              We&rsquo;re a team of seven: two founders, three engineers, a marketer and me. So designing for developers meant owning the whole experience, from the API and the docs to the defaults and the editing their own users get for free.
            </p>
          </>
        ),
      },
      {
        type: 'pivot',
        before: {
          label: 'When I joined',
          title: 'Building behind closed doors',
          body: 'One big project, built without showing it to the people it was for.',
        },
        after: {
          label: 'What I changed',
          title: 'Testing with real people, early and often',
          body: 'User testing and time in people’s real work, so every pivot since has been led by what we learned, not by guesses.',
        },
      },
      {
        type: 'chapter',
        heading: 'Point and edit: editing charts by clicking on them',
        body: (
          <>
            <p>
              Editing a chart used to mean digging through side panels, where everything was really hard to find. You had to know where a setting lived before you could change it.
            </p>
            <p>
              Everything was on the table. One of our biggest customers, Gamma, had built their whole product around side panels, so a better panel was the safe answer, and we felt pretty trapped by it. Prompting was the other obvious one, but typing out what you want takes far too long for a quick change. We wanted it to feel fast, natural and easy, and a bit delightful too.
            </p>
            <p>
              So I took inspiration from the design tools people already know, like Canva and Google Slides: you click the thing you want to change, and its controls appear right there. Nobody has to learn it.
            </p>
          </>
        ),
      },
      {
        type: 'hmw',
        items: [
          'make changing a chart as quick as pointing at it?',
          'let people edit without knowing where a setting lives?',
        ],
      },
      {
        type: 'pivot',
        before: {
          label: 'Before',
          title: 'Side panels',
          body: 'Every setting lived in a panel off to the side. You had to know where something was before you could change it.',
        },
        after: {
          label: 'Point and edit',
          title: 'Click the thing, change the thing',
          body: 'Click a bar, an axis or the legend and its controls open right there, just like the design tools people already use.',
        },
      },
      {
        type: 'liveEdit',
        caption:
          'This is the real Graphy editor, running right here. Click a bar, an axis or the background and change it. Drawn on the SDK’s own public weekly downloads from npm.',
      },
      {
        type: 'chapter',
        heading: 'Getting buy-in with a working prototype',
        body: (
          <>
            <p>
              I was really passionate about it, so I built a working prototype off my own back rather than arguing for it. We decided to show it to Gamma to inspire them, and they loved it so much they&rsquo;re building it into their product.
            </p>
            <p>
              The team love it because it&rsquo;s so intuitive, and it&rsquo;s become one of our strongest sales demos, landing with some very big names.
            </p>
          </>
        ),
      },
      {
        type: 'chapter',
        heading: 'Just shipped: freeform annotations',
        body: (
          <>
            <p>
              Annotations are how a chart tells its story: the arrow that says &ldquo;up 67% on last week&rdquo;, the
              note pinned to a spike. They worked, but they&rsquo;d come over from our old app and were looking dated.
              As we moved more features into the SDK, the team agreed it was time for a refresh.
            </p>
            <p>
              I&rsquo;ve just redesigned annotating to be freeform, so annotations sit wherever the story needs them.
            </p>
          </>
        ),
      },
      {
        /* The real editor in annotate mode, in the same style as the editable chart above */
        type: 'liveArrow',
        caption: 'The real annotating, running right here. Click the arrow to change its label, colour or size, or drag its ends to other bars.',
      },
      {
        type: 'chapter',
        heading: 'Designing the default chart theme',
        body: (
          <>
            <p>
              Every chart drawn with the SDK starts from the default theme, so it&rsquo;s the first thing developers and their users see. The brief was to stand out from chart libraries like Highcharts and Recharts, which all look much the same: grids, hard edges and boxes.
            </p>
            <p>I set the direction for how ours should feel.</p>
          </>
        ),
      },
      {
        type: 'cards',
        items: [
          { title: 'Neutral enough to make your own', body: 'When a company applies its own brand, the change should be obvious. The default is the starting point, not the personality.' },
          { title: 'Modern', body: 'Mostly in the bar shapes: soft, rounded shoulders instead of the hard boxes every other library uses.' },
          { title: 'Warm and friendly', body: 'Inviting and grown-up at the same time. Warm cream, never clinical white.' },
          { title: 'Colour that means something', body: 'Colour as a signal, the way red, amber and green mean something, never colours picked at random.' },
        ],
      },
      {
        type: 'text',
        body: (
          <p>
            It took five rounds. Each one used the same chart and the same data, so the only thing that changed was the colour and the surface.
          </p>
        ),
      },
      {
        type: 'figure',
        images: [
          g('default-round1', 'Round one: ink-black bars on white, with Friday in bright blue'),
          g('default-round2', 'Round two: primary blue bars on a cool grey surface'),
          g('default-round4', 'Round four: stone bars, with Monday red, Thursday amber and Friday green'),
          g('default-final', 'The final round: Brick bars on warm cream'),
        ],
        caption: 'Rounds one, two and four, then the final round, all on the same chart and data. The earlier rounds are reconstructed from my notes by recolouring the final chart. Round three is further down.',
      },
      {
        type: 'cards',
        numbered: true,
        items: [
          { title: 'Ink black', body: <>Ink-black bars on white, with a blue highlight. &ldquo;Far too strong&rdquo;: it read as clinical, not friendly.</> },
          { title: 'Cool grey', body: <>A cool grey surface with primary blue bars. &ldquo;School like&rdquo;, &ldquo;like a rainy day&rdquo;: the warmth was missing.</> },
          { title: 'Heritage terracotta', body: 'Warm terracotta and amber. Warm at last, but made from instinct, and replaced once references came in.' },
          { title: 'Signal colours', body: <>Stone bars, with a saturated red, amber and green on bars that weren&rsquo;t signalling anything. &ldquo;I don&rsquo;t understand the use of colour&rdquo;: too loud, and if colours need explaining, they don&rsquo;t mean anything.</> },
          { title: 'Brick', body: 'One lead colour on warm cream, with translucent bars and rounded shoulders. This one shipped.', tag: 'Shipped' },
        ],
      },
      {
        type: 'pivot',
        before: { label: 'Rounds one to four', title: 'Made from instinct', body: 'Too cold, too cold again, warm but guessed, then colours that were too loud and didn’t mean anything.' },
        after: { label: 'Round five', title: 'Made from references', body: 'The round that worked started from a set of references, and every colour comes from one choice.' },
      },
      {
        type: 'figure',
        images: [g('default-brick', 'Brick: the final default, a bar chart of actual against forecast in brick red on cream'), g('default-terracotta', 'The terracotta round it replaced, the same chart in a more orange terracotta')],
        caption: 'Brick (left), now the live default on graphy.dev/charts, against the terracotta round it replaced. The forecast is the lead colour, a shade lighter.',
      },
      {
        type: 'text',
        heading: 'One colour decision, everything derived',
        body: (
          <p>
            The rest of the palette comes from that one choice. A forecast is the lead colour a shade lighter, segments that touch step through tones of one family, and distinct things get distinct colours. Nothing is random. Alongside the default, I&rsquo;ve designed 16 published themes, from Blueprint and Botanical to Typewriter and Watercolor.
          </p>
        ),
      },
      {
        type: 'figure',
        images: [g('default-board-charts', 'From the proposal board: a stacked bar chart, a donut, a line chart and a scatter plot, all in Brick')],
        caption: 'From the proposal board: every chart type in the default, drawn by the real renderer.',
      },
      {
        type: 'chapter',
        heading: 'Turning design feedback into written rules',
        body: (
          <>
            <p>
              I don&rsquo;t want to give the same feedback twice. So every correction I make gets written down as a principle, and the principles become design specs, engineering handover docs and house rules for the website. The team can work to the standard without me in the room.
            </p>
            <p>
              I&rsquo;ve turned my design rules into skills for Claude, so it can theme charts to my standard without needing a fresh brief each time.
            </p>
          </>
        ),
      },
      {
        type: 'cards',
        numbered: true,
        items: [
          { title: 'Colour has to mean something', body: 'Every colour comes from one choice: a forecast is the lead colour in a lighter shade, and segments that touch step through tones of one family. Nothing is random.' },
          { title: 'Drawn beats distorted', body: 'If a theme has texture, draw it into the marks. Don’t run filters over a finished chart.' },
          { title: 'Never invent marks', body: 'A theme restyles the chart. It never adds shapes the data didn’t ask for.' },
          { title: 'No default without references', body: 'Every round I made from instinct was binned. The one that survived started from a reference set.' },
        ],
      },
      {
        type: 'figure',
        images: [g('default-board-library', 'The colour library and the design tokens for engineers, from the default theme’s proposal')],
        caption: 'The colour library and tokens from the proposal: one decision, everything derived, written down for engineers.',
      },
      {
        type: 'chapter',
        heading: 'How I work: designing on real charts in code',
        body: (
          <>
            <p>
              I have the SDK in Claude, so everything I design builds on the real thing. Depending on how complex it
              is, I either open a pull request, or share an artefact with the team that holds the whole design spec
              and every edge case.
            </p>
            <p>
              Figma could never cope with all the edge cases a chart has: long labels, empty data, a hundred categories, negative values. Now I design on real charts with real data, and honestly, I can make anything. And I’m always pairing with engineers along the way.
            </p>
            <p>
              Across the team I&rsquo;ve pushed us to stay close to customers and to ship fast, then improve. Getting something real in front of people beats perfecting it in private, which is the lesson from my very first weeks here.
            </p>
          </>
        ),
      },
      {
        type: 'claudeMock',
        caption: 'A mock-up of how I work: a Claude Code session changing the real chart with the Graphy SDK. The preview is live.',
      },
      {
        /* Live charts, as an example of designing on the real SDK */
        type: 'liveCharts',
        caption:
          'Two more live charts, drawn right here by the Graphy SDK and styled to this site, from the React SDK’s public weekly downloads on npm.',
      },
      {
        type: 'chapter',
        heading: 'The results',
        body: (
          <>
            <p>
              Point and edit has become one of our strongest sales demos, landing with some very big names. One of our biggest customers loved it so much they&rsquo;re building it into their own product.
            </p>
            <p>
              And Brick is now the default every chart starts from, alongside the 16 themes I&rsquo;ve designed and published.
            </p>
          </>
        ),
      },
    ],
  },
  {
    id: 'graphy-responsive',
    parent: { to: '/work/graphy', label: 'Graphy' },
    v2: true,
    teaser: 'Charts that still work when they’re tiny: measured on 70 charts, from 39 passing to 62.',
    title: 'Charts at any size',
    madeFor: 'At Graphy',
    bg: C.accent,
    intro:
      'Charts made with the Graphy SDK end up in all sorts of boxes, from full-width dashboards to a corner of a slide. At small sizes they were falling apart. I turned “charts break when they’re small” into something we could measure, then fixed it in five rounds of review, taking our test charts from 39 out of 70 passing to 62.',
    facts: [
      { label: 'Role', value: 'Product designer, working with our engineers' },
      { label: 'When', value: '25 to 30 November 2026' },
      { label: 'Tested on', value: '14 real SDK charts at 5 widths' },
      { label: 'I work in', value: 'Claude, on the real SDK' },
    ],
    tldr: {
      points: [
        { label: 'The problem', body: 'At small sizes, labels overprinted each other or vanished, notes wrapped mid-word, and with a title, subtitle and source the chart itself shrank to a few pixels tall.' },
        { label: 'What I did', body: 'Built a test bed of 70 charts with a clear pass rule, then designed a written order for what gives way first, so the chart always keeps its space.' },
        { label: 'How I work', body: 'Five rounds of review, each with specific feedback and a specific change, and every chart checked by hand before it was shown.' },
        { label: 'The result', body: '62 of 70 charts pass, up from 39, plus an engineering write-up, 8 asks for the SDK and 4 bugs found along the way.' },
      ],
      stats: [
        { value: '39 → 62', label: 'of 70 test charts pass' },
        { value: '37 → 134px', label: 'chart height, smallest column chart' },
        { value: '70', label: 'charts per test run' },
        { value: '12', label: 'SDK asks and bugs for engineering' },
      ],
      images: [
        r('testbed-after', 'The test bed at 375 pixels wide with the rules switched on: nine charts, each passing its target'),
      ],
    },
    blocks: [
      {
        type: 'chapter',
        heading: 'The problem: small charts were unreadable',
        body: (
          <>
            <p>
              I looked at our charts at the sizes people actually use them, from 280 to 480 pixels wide, and found a lot breaking. Totals on stacked bars printed over each other. Long category labels on horizontal bars disappeared. Notes wrapped mid-word, so &ldquo;relaunch&rdquo; became &ldquo;relaunc / h&rdquo;.
            </p>
            <p>
              Worst of all, at 280 pixels with a title, subtitle, caption and source, there was almost no room left, and the chart itself shrank to a few pixels tall. All the text around a chart, and barely any chart.
            </p>
          </>
        ),
      },
      {
        type: 'figure',
        images: [r('annotated-before', 'Today: an annotated column chart at two small sizes. The title, subtitle, note and caption fill the box, and the chart is squashed to 37 and 75 pixels tall')],
        caption: 'Today, at two small sizes. The text keeps all its space and the chart gets what’s left: 37px tall, against a target of 130.',
      },
      {
        type: 'figure',
        images: [r('stacked-before', 'Today: a stacked column chart where every total prints on top of the next, into an unreadable line of numbers')],
        caption: 'Stack totals print over each other until they’re an unreadable line of numbers.',
      },
      {
        type: 'figure',
        images: [r('hbar-before', 'Today: a horizontal bar chart where the country names have disappeared and the percentage labels pile on top of each other')],
        caption: 'On horizontal bars, the long country names disappear completely, and the values pile up.',
      },
      { type: 'quote', text: 'We should never not see the chart.' },
      {
        type: 'text',
        heading: 'And charts can’t always grow',
        body: (
          <p>
            The easy fix is to make the box taller, but that isn&rsquo;t always possible. On a slide in Gamma, the space is fixed. So the chart has to work inside the space it&rsquo;s given.
          </p>
        ),
      },
      {
        type: 'hmw',
        items: ['make sure the chart always gets its space, whatever size the box is?', 'decide what gives way, so it’s the same answer every time?'],
      },
      {
        type: 'chapter',
        heading: 'Measuring it: 70 charts and a pass rule',
        body: (
          <p>
            &ldquo;It looks broken&rdquo; is hard to fix and impossible to prove. So before designing anything, I built a test bed: 14 real SDK charts, from annotated columns and stacked bars to dense lines, donuts, heatmaps and a chart with 24 categories. Each one at five widths, from a phone to a full screen.
          </p>
        ),
      },
      {
        type: 'cards',
        items: [
          { title: '14 charts × 5 widths', body: '280, 375, 600, 900 and 1280 pixels wide, all at 4:3. That’s 70 charts every time I ran it.' },
          { title: 'One pass rule', body: 'The chart area keeps at least 60% of the box height. Anything less, and the chart has lost to its own labels.' },
          { title: 'Pass or fail, at a glance', body: 'Every chart shows how tall it is against the target, and whether it passes, so a failure is obvious without measuring.' },
          { title: 'Today vs. my fixes', body: 'Every fix can be switched on and off, so we could always compare it with the SDK as it ships today.' },
        ],
      },
      {
        type: 'figure',
        images: [r('testbed-before', 'The test bed with fixes off, as the SDK ships today, at 375 pixels wide: nine charts, every one squashed under its text and failing its target')],
        caption: 'The test bed with the fixes switched off, as the SDK ships today, at 375px. Every chart here fails.',
      },
      {
        type: 'chapter',
        heading: 'Five rounds of review',
        body: <p>Each round, the feedback was written down and answered with a specific change. Nothing was shown until every chart had been checked by hand.</p>,
      },
      {
        type: 'cards',
        numbered: true,
        items: [
          { title: 'Build the test bed', body: 'Recorded everything that broke. No fixes yet, just the evidence.' },
          { title: 'The box is the contract', body: 'The box never grows, and the chart gets a guaranteed minimum height. Other text gives way in a fixed order, and anything dropped moves behind an ⓘ. Notes too narrow to read become a marker on the data point.' },
          { title: 'Less padding, keep the title', body: 'Outer padding was a fixed 24px; now it scales from 8 to 24px with the width. The title is never removed: at its smallest it’s cut to one line, with the full text in the ⓘ.' },
          { title: 'A compact mode', body: 'For boxes under 420px: smaller text, no axis titles or data labels, shorter category labels (J F M, Q1, UK) and the top 6 bars in a ranking.' },
          { title: 'One written order', body: 'Everything above, written down as one give-way order that engineers can build from.' },
        ],
      },
      {
        type: 'pivot',
        before: { label: 'Before', title: 'The chart shrinks to fit the text', body: 'Every piece of text kept its space, so the chart got whatever was left over.' },
        after: { label: 'After', title: 'The box is the contract', body: 'The chart keeps 60% of the box, and the text steps aside in a fixed order.' },
      },
      {
        type: 'chapter',
        heading: 'The order things give way',
        body: (
          <>
            <p>The chart keeps 60% of the box height. When space runs out, things give way in this order:</p>
            <ol className="list-decimal pl-6 space-y-1">
              <li>Data labels off. Values stay in the tooltip.</li>
              <li>Note text moves to the ⓘ. Highlights and lines stay.</li>
              <li>Note marks off.</li>
              <li>The caption moves to the ⓘ.</li>
              <li>Axis titles off.</li>
              <li>Text drops to its minimum: a 12px title instead of 18px, everything else a little smaller, and tighter gaps.</li>
              <li>The subtitle is cut to one line.</li>
              <li>The source is cut to one line.</li>
              <li>The title is cut to two lines, then one.</li>
              <li>The headline number goes.</li>
              <li>The subtitle moves to the ⓘ.</li>
            </ol>
            <p>The title, legend and source are never removed, because a chart without them can&rsquo;t be trusted. And anything cut short or moved can still be read in full behind the ⓘ.</p>
          </>
        ),
      },
      {
        type: 'giveWay',
        caption: 'The same order, drawn. Numbers show when each part steps aside, and the chart always keeps its 60%.',
      },
      {
        type: 'text',
        heading: 'Dates that fit',
        body: (
          <>
            <p>
              Date labels got their own rule. Each date axis picks the longest format that fits, stepping down a ladder: January 2025, then Jan 2025, then Jan &rsquo;25, then just Jan with the year shown once, and finally J F M when every month is ticked. The first and last labels line up with the edges instead of centring, so they never get clipped. That fixed &ldquo;n 2025&rdquo;.
            </p>
          </>
        ),
      },
      {
        type: 'chapter',
        heading: 'Edge cases',
        body: <p>Rules like this break at the edges, so I went looking for where. A few of them:</p>,
      },
      {
        type: 'cards',
        items: [
          { title: 'When the note is the point', body: 'A target line or a “record month” note is the whole story, so dropping it loses the meaning. Authors can mark a note as essential to keep it.' },
          { title: 'Two value axes', body: 'Without axis titles you can’t tell which axis is which, so dual-axis charts keep their titles.' },
          { title: 'Charts that flicker', body: 'Dropping something frees space, which brings it back, which takes the space again. Things only come back once there’s 10% to spare.' },
          { title: 'Titles with no spaces', body: 'A URL or an ID has nowhere to break, so it falls back to cutting by character.' },
        ],
      },
      {
        type: 'chapter',
        heading: 'A build order for engineering',
        body: (
          <>
            <p>The whole thing is too big to build at once, so I proposed an order where each step is useful on its own:</p>
            <ol className="list-decimal pl-6 space-y-1">
              <li><strong>Bugs first.</strong> Small, independent, and visible in every demo today.</li>
              <li><strong>Building blocks.</strong> Padding that scales, a minimum text size, and titles that can be cut to a set number of lines.</li>
              <li><strong>The 60% rule.</strong> The give-way order and the ⓘ, the biggest piece.</li>
              <li><strong>Axis labels.</strong> Thinning crowded labels and the date ladder, which can run alongside.</li>
              <li><strong>Edge cases.</strong> These need product decisions first, so they come last.</li>
            </ol>
          </>
        ),
      },
      {
        type: 'chapter',
        heading: 'The result: 39 to 62 charts passing',
        body: (
          <p>
            Same 70 charts, same pass rule. With the SDK as it ships today, 39 pass. With the final rules, 62 do. At the smallest width, the charts get their space back:
          </p>
        ),
      },
      {
        type: 'figure',
        images: [r('testbed-after', 'The same test bed at 375 pixels wide with Fit in box switched on: nine charts with full-height plots, each passing its target and listing what gave way')],
        caption: 'The same test bed at 375px, with Fit in box switched on. Every chart passes, and each card lists what gave way to get there.',
      },
      {
        type: 'figure',
        images: [r('annotated-after', 'With the rules: the same annotated column chart. The title is cut to one line, the note and caption have moved behind an info button, and the chart is 134 pixels tall')],
        caption: 'The same chart with the rules. The title is cut to one line, the rest moves behind the ⓘ, and the chart is 134px tall. Each card lists what gave way.',
      },
      {
        type: 'figure',
        images: [r('multiline-after', 'With the rules: a multi-line chart with three lines labelled directly at their ends, a short subtitle and year-only date labels')],
        caption: 'The multi-line chart goes from 62px to 119px. The subtitle is cut to one line and the dates step down to just the year.',
      },
      {
        type: 'figure',
        images: [r('hbar-after', 'With the rules: a horizontal bar chart with long country names shortened, such as DR Con… and NZ, and readable labels')],
        caption: 'Long country names are shortened, so the labels are readable again.',
      },
      {
        type: 'figure',
        images: [r('stacked-after', 'With the rules: the stacked column chart with clear bars, single-letter month labels and the legend collapsed to “+1”')],
        caption: 'No more overprinting. Months shorten to J F M and the legend collapses to “+1”. At the very smallest size it still just misses, as one of the 8 with a legend in a short box.',
      },
      {
        type: 'stats',
        items: [
          { value: '37 → 134px', label: 'annotated column chart, at 280px wide' },
          { value: '62 → 119px', label: 'multi-line chart' },
          { value: '98 → 119px', label: 'horizontal bars, with readable labels again' },
          { value: '8', label: 'still failing, and why we know' },
        ],
      },
      {
        type: 'text',
        heading: 'The 8 still failing',
        body: (
          <p>
            All 8 are boxes under about 230 pixels tall with a legend. The title, legend and source take about 95 pixels between them, which doesn&rsquo;t leave enough room. The open decision is whether a tiny box can swap its legend for labels on the lines themselves, or whether the target drops at that size. The test bed will score it either way, and I&rsquo;d rather show that than hide it.
          </p>
        ),
      },
      {
        type: 'chapter',
        heading: 'What I handed to engineering',
        body: <p>Designing the rules was half of it. The other half was giving our engineers everything they needed to build them.</p>,
      },
      {
        type: 'cards',
        items: [
          { title: 'An engineering write-up', body: 'The rules, plus a table of edge cases by size.' },
          { title: '8 asks for the SDK', body: 'The main one: a layout priority, or a minimum chart area, built into the SDK itself.' },
          { title: '4 bugs found', body: 'A category axis hiding all its labels instead of some, the first date clipped at the left edge, overprinting stack totals, and the donut total disappearing when small.' },
          { title: 'A live prototype', body: 'All 70 charts at every width, with each fix switchable, to compare with the SDK today.' },
        ],
      },
      {
        type: 'chapter',
        heading: 'How I worked',
        body: (
          <>
            <p>
              <strong>Measure before fixing.</strong> The test bed came first, so every change was judged against the same 70 charts and the same rule.
            </p>
            <p>
              <strong>Make failure visible.</strong> Every chart showed its own height against the target, and whether it passed. Reviews became &ldquo;why is that one failing?&rdquo;, not a debate about taste.
            </p>
            <p>
              <strong>Turn feedback into rules.</strong> Each comment became a rule for every chart, like &ldquo;the title is never removed&rdquo;, rather than a fix for one.
            </p>
            <p>
              <strong>Check everything before review.</strong> From round four, every chart was checked by hand before it went back to the team.
            </p>
          </>
        ),
      },
    ],
  },
  {
    id: 'graphy-data',
    parent: { to: '/work/graphy', label: 'Graphy' },
    v2: true,
    teaser: 'A daily dashboard and a weekly receipt the team actually read, and the get started page they led me to redesign.',
    title: 'Using data to make informed growth decisions',
    madeFor: 'At Graphy',
    bg: C.accent,
    intro:
      'At a team of seven, nobody owned analytics, and our numbers were scattered across npm, our docs and the website. I built a daily dashboard and a weekly receipt that turned them into one insight and one next step, then used what they showed to redesign our get started page.',
    facts: [
      { label: 'Role', value: 'Designed and built both, then the redesign' },
      { label: 'When', value: 'Autumn 2026' },
      { label: 'Data from', value: 'npm, docs, website, cookbook and product usage' },
      { label: 'Built with', value: 'Our own SDK and Claude, so it was dogfooding too' },
    ],
    tldr: {
      points: [
        { label: 'The problem', body: 'Our numbers lived in five places, and the most visible one, npm downloads, flattered us, because every release we published counted as downloads.' },
        { label: 'What I did', body: 'Built a dashboard that puts every source in one place and leads with a key insight and a next step, plus a weekly receipt with one insight for the whole team.' },
        { label: 'Acting on it', body: 'The data showed developers were reaching for our AI agent path, so I redesigned the get started page around it: one clear default and one next step.' },
        { label: 'The result', body: 'Comparing the week before the new page with the week after, agent docs reads rose 70%, from 493 to 836.' },
      ],
      stats: [
        { value: '+70%', label: 'agent docs reads, the week before vs after the redesign' },
        { value: '5', label: 'data sources in one place' },
        { value: 'Daily', label: 'refreshed every weekday morning' },
        { value: '1', label: 'insight and next step, front and centre' },
      ],
      images: [
        d('dashboard', 'The Graphy SDK adoption dashboard, with a key insight and four panels of numbers'),
      ],
    },
    blocks: [
      {
        type: 'chapter',
        heading: 'The problem: our data was scattered and misleading',
        body: (
          <>
            <p>
              As a team of seven, we had no analyst. Downloads were on npm, docs reads in Mintlify, website visits in another tool, and product usage somewhere else again. Most weeks nobody looked at all of them together.
            </p>
            <p>
              The number everyone did look at, npm downloads, was misleading. Every time we published a new version, build servers re-downloaded it, so our busiest weeks were often just our busiest release weeks. I wanted us to make decisions on what developers were actually doing.
            </p>
          </>
        ),
      },
      {
        type: 'chapter',
        heading: 'Every day: an adoption dashboard',
        body: (
          <>
          <p>
            I built a dashboard that brings npm installs, docs reads, website visitors and usage into one place, and refreshes itself every weekday morning. It leads with what matters: a key insight, and what to do next.
          </p>
          <p>
            The charts in both the dashboard and the weekly receipt are made with our own SDK. So looking at them every day was also dogfooding: we used our product the way our customers did, and caught rough edges before they did.
          </p>
          </>
        ),
      },
      {
        type: 'figure',
        images: [d('dashboard', 'The Graphy SDK adoption dashboard: a key insight and a next step at the top, then four panels for npm installs, installs on days with no release, docs views and site visitors, and a box to ask questions about the numbers')],
        caption: 'The dashboard we checked every day. The top card says what changed and what to do about it.',
      },
      {
        type: 'cards',
        items: [
          { title: 'Honest numbers', body: 'A separate panel counts installs only on days with no release, about 146 a day. That gave us a realistic ceiling on real installs, not the flattering total.' },
          { title: 'An insight, then a next step', body: 'Every update leads with one finding and one action, like “Find out what ran on 7 Dec. Agent docs reads spiked that day too.”' },
          { title: 'Ask it anything', body: 'Anyone on the team can ask questions in plain English, like “Is the SDK growing?”, and get an answer from the same data.' },
          { title: 'No upkeep', body: 'It refreshes itself every weekday at 10am, so the numbers are always current without anyone remembering to update them.' },
        ],
      },
      {
        type: 'chapter',
        heading: 'Every week: a team receipt',
        body: (
          <>
            <p>
              Dashboards are easy to ignore, so once a week I also made a receipt for the whole team. It led with one insight of the week, then listed last week&rsquo;s actions, who was away, the weather in each of our cities, and a joke.
            </p>
            <p>The jokes got people reading. The insight at the top is what kept them coming back.</p>
            <p>
              Early receipts led with npm downloads, like the one below. Once I saw how much our own releases inflated them, I switched the headline insight to docs reads and added a count of installs on days with no release to the dashboard.
            </p>
          </>
        ),
      },
      {
        type: 'figure',
        images: [d('receipt-wide', 'Weekly receipt number 5: the insight of the week, that React SDK npm downloads hit 9.9k, up 68%, with a weekly chart, then actions from Monday’s kickoff, who is away, the weather in six cities, and a dad joke')],
        caption: 'Receipt No. 05, from November: one insight up top, then the week’s actions, who’s away, the weather in each of our cities, and a joke.',
      },
      {
        type: 'chapter',
        heading: 'Acting on it: redesigning the get started page',
        body: (
          <>
            <p>
              The numbers kept pointing the same way: developers were increasingly asking their AI coding agents to add Graphy for them. But our get started page treated that path and the traditional install as equals, side by side, with a vague introduction, two identical Docs buttons and a large licensing block competing for attention.
            </p>
            <p>I redesigned it around one clear default, launched on 2 December.</p>
          </>
        ),
      },
      {
        type: 'figure',
        images: [d('getstarted-before', 'The old get started page: a vague introduction, two equal cards side by side for the AI agent and the React SDK, two Docs buttons, and a large licensing section')],
        caption: 'Before: two equal paths, a vague introduction, and a lot competing for attention.',
      },
      {
        type: 'figure',
        images: [d('getstarted-after', 'The new get started page: a clear introduction, one card with AI agent and React SDK tabs that opens on the AI agent, one command, a Read the skill docs button, and a one-line licence note')],
        caption: 'After: one card that opens on the AI agent path, one command, and one clear next step.',
      },
      {
        type: 'cards',
        numbered: true,
        items: [
          { title: 'Say what you’ll get', body: '“Two ways to your first chart: hand it to your coding agent, or install the React SDK yourself.”' },
          { title: 'One default, not two equals', body: 'Tabs instead of side-by-side cards, opening on the path most people were taking.' },
          { title: 'One next step', body: 'A single “Read the skill docs” button, with a lighter “No setup? Try it in Claude or Codex” for the curious.' },
          { title: 'Get the licence out of the way', body: 'The licensing block shrank to one line under the card, so it informs without competing.' },
        ],
      },
      {
        type: 'chapter',
        heading: 'The result: agent docs reads rose 70%',
        body: (
          <>
            <p>
              Comparing the last full week before the new page with the first full week after it, agent docs reads rose 70%, from 493 to 836. We didn&rsquo;t A/B test it, so I&rsquo;d call that a strong signal rather than proof, and the dashboard kept watching.
            </p>
            <p>
              Installs nearly doubled that week too, but over half came on a single day we couldn&rsquo;t yet explain, so I left that number out until we knew why. Knowing which numbers not to celebrate was as much a part of this as the charts.
            </p>
          </>
        ),
      },
      {
        type: 'chapter',
        heading: 'How I worked: making data easy to act on',
        body: (
          <>
            <p><strong>Be honest about the numbers.</strong> Separate real use from noise, and say when something is a signal rather than proof.</p>
            <p><strong>Lead with what to do.</strong> Every update ends in a next step, so data turns into decisions.</p>
            <p><strong>Make it something people want to read.</strong> A dashboard nobody opens doesn&rsquo;t help, so the weekly receipt was designed to be read.</p>
          </>
        ),
      },
    ],
  },
  {
    id: 'swatchmaker',
    v2: true,
    teaser: 'See any paints together before you buy.',
    title: 'SwatchMaker',
    madeFor: 'For anyone choosing paint',
    bg: C.pink,
    intro:
      'See any paints together before you buy. Over 5,000 real colours from ten UK brands, side by side, with one key to shuffle through them. It was my first app, and it started as a one-shot prototype at 4am before turning into a real product people use every day.',
    facts: [
      { label: 'Role', value: 'Design and build, solo' },
      { label: 'Started in', value: 'Figma Make, one prompt' },
      { label: 'Built with', value: 'Claude Code' },
      { label: 'Covers', value: '5,000+ paints, 10 brands' },
    ],
    link: { href: 'https://www.swatchmaker.uk/', label: 'Visit swatchmaker.uk' },
    tldr: {
      points: [
        { label: 'The problem', body: 'A paint colour’s true tone is hard to judge. Screenshots scattered through my Figma files, and tester pots that look nothing like on the wall.' },
        { label: 'What I did', body: 'Designed and built a way to see any paints side by side: over 5,000 real colours from ten UK brands, shuffled with the spacebar.' },
        { label: 'What I learned', body: 'My first one-shot looked right, but every colour in it was made up. Real data had to come first, so I scrape every brand’s own colours, and still do.' },
        { label: 'The result', body: 'Live at swatchmaker.uk. Claude posts to Instagram for me every day, and by reading what worked and doubling down, one reel reached 171k views and followers went from 44 to 780 in nine days.' },
      ],
      stats: [
        { value: '5,000+', label: 'real paint colours' },
        { value: '10', label: 'UK paint brands' },
        { value: '171k', label: 'views on one Instagram reel' },
        { value: '44 → 780', label: 'Instagram followers in nine days' },
      ],
      images: [
        sm('phone-1', 'Dulux Roasted Pumpkin 6 above Valspar Rhubarb and Custard, on a phone'),
        sm('phone-2', 'Valspar Green Willow above Dulux Chalky Downs 5'),
        sm('phone-3', 'Valspar Kidney Bean above Farrow & Ball Middle Ground'),
      ],
    },
    blocks: [
      {
        type: 'chapter',
        heading: 'The problem: paint colours are hard to judge',
        body: (
          <>
            <p>
              I kept finding screenshots of paint colours scattered through my Figma files, one from each brand’s
              website, dropped next to each other so I could compare them, which wasn’t exactly a great system.
            </p>
            <p>
              Looking at paint in a shop can be really misleading too, because a light colour on a tin or a tiny chip
              often goes on the wall a lot darker, and you only find out once it’s up.
            </p>
            <p>
              Side by side, big, on your phone or monitor, you see the tone of a colour much more honestly, because it
              sits next to another one. And a plain line like “On the blue side of aqua” tells you what your eye might
              miss.
            </p>
          </>
        ),
      },
      {
        type: 'hmw',
        items: [
          'help someone see two brands’ colours side by side, honestly?',
          'make choosing paint feel like play, not homework?',
          'say what a colour really is, in plain words?',
        ],
      },
      {
        type: 'chapter',
        heading: 'Where it started: a one-prompt prototype',
        body: (
          <>
            <p>
              I woke up with the idea and made it in Figma Make in about five minutes. That first one-shot was already
              useful to me, and when I shared it on LinkedIn I got seven DMs. So I kept going: from Figma Make to
              Cursor, and eventually to Claude Code.
            </p>
            <p>
              There was one massive catch though, because it looked right but every hex code in it was made up, and a
              paint app with fake colours is worse than no app at all.
            </p>
          </>
        ),
      },
      {
        type: 'figure',
        images: [
          sm('chips', 'The first version, called chips, comparing Skimming Stone and Hague Blue with their codes and hex values'),
        ],
        frame: true,
        caption: 'The first version, called chips. One prompt, already useful, and every colour in it invented.',
      },
      {
        type: 'pivot',
        before: {
          label: 'First version',
          title: 'Looks right, colours made up',
          body: 'The one-shot prototype was useful straight away, but every single hex code in it was invented.',
        },
        after: {
          label: 'What I changed',
          title: 'Real colours, from the brands themselves',
          body: 'I scrape every brand’s own published colours, and re-run it whenever a range changes, so nothing’s guessed.',
        },
      },
      {
        type: 'chapter',
        heading: 'Using real colour data',
        body: (
          <>
            <p>
              So job one was writing scripts to scrape the real hex code for every colour from every brand’s website,
              and I still run them whenever a range changes. Every site is built differently, some publish their
              colours as data, some hide them in the page and some sit behind a wall that needs a real browser, but the
              rule’s always the same: the colour has to come from what the brand publishes, never a guess.
            </p>
            <p>
              Then there were the words. Brands either describe a colour in a whole paragraph or not at all, so every
              paint now has one plain line about its tone, like “A soft, pale warm beige”, in sentence case and British
              spelling and short enough to fit on one line.
            </p>
          </>
        ),
      },
      {
        type: 'stats',
        items: [
          { value: '5,000+', label: 'real paint colours' },
          { value: '10', label: 'UK paint brands' },
          { value: '34', label: 'scraping scripts' },
          { value: '4,600', label: 'colour descriptions written' },
        ],
      },
      {
        type: 'chapter',
        heading: 'Comparing colours with one key',
        body: (
          <>
            <p>
              The heart of it is the spacebar. Every time you hit it you get a new pairing of real paints from any
              brand, and you can lock the colour you love and keep hitting space until its partner turns up, or undo if
              you change your mind. My pal is obsessed with “smashing the spacebar”, which is exactly the point,
              because choosing paint should feel like play rather than homework.
            </p>
            <p>
              My favourite feature is the upload, where you give it any inspiration, like a wallpaper, a photo or a
              painting, and it finds the closest real paints from the whole library.
            </p>
          </>
        ),
      },
      {
        type: 'figure',
        images: [
          sm('phone-1', 'Dulux Roasted Pumpkin 6 above Valspar Rhubarb and Custard, on a phone'),
          sm('phone-2', 'Valspar Green Willow above Dulux Chalky Downs 5'),
          sm('phone-3', 'Valspar Kidney Bean above Farrow & Ball Middle Ground'),
        ],
        frame: true,
        caption: 'Hit space, or tap New colours, for a fresh pairing. Every one is a real paint you can buy.',
      },
      {
        type: 'figure',
        images: [
          { src: '/swatchmaker.webp', alt: 'A bathroom photo next to the paints it matched: La Torre, Follingsby and Pale Taupe', w: 1200, h: 657 },
        ],
        frame: true,
        caption: 'Upload any picture and it finds the closest real paints.',
      },
      {
        type: 'chapter',
        heading: 'Marketing: directing an agent, and letting the data decide',
        body: (
          <>
            <p>
              Posting every day is a whole job in itself, so I gave the day-to-day to a Claude agent. It&rsquo;s connected
              to the Instagram API, renders every post from the live app so the colours always match the site, writes
              the captions, tags every brand, and logs what it&rsquo;s posted. Nothing goes out without my yes.
            </p>
            <p>
              But I&rsquo;m the creative director, not a button. I set the goal (followers and visitors to the site), the
              rules (every post has to answer something people actually search for) and the design (every post is the
              app itself). When something&rsquo;s off, I say so, and the agent writes my feedback into its playbook, like
              &ldquo;titles too big, doesn&rsquo;t look refined&rdquo; or &ldquo;they all feel too beigey now&rdquo;.
              Over seven weeks that playbook has grown to nearly 400 lines of my rules, so the standard holds without
              me repeating myself.
            </p>
            <p>
              Because posting costs me almost nothing, I can test lots of ideas and let the numbers decide what I do
              next. This is what the data told me, and what I changed.
            </p>
          </>
        ),
      },
      {
        type: 'cards',
        numbered: true,
        items: [
          { title: 'Palette posts got about 3 views each', body: 'So I stopped making them the main post. They now fill the gaps, a couple a week.' },
          { title: 'A lookalike post got 110 views', body: 'A small number, but a clear signal, so I doubled down. The next one reached 171k views and brought in 624 followers.' },
          { title: 'Saves were 5× likes', body: 'People keep these as a reference, so I made lists they can save, with everything on screen at once rather than revealed in a video.' },
          { title: '41% of TikTok views came from search', body: 'So every post now answers something people actually search for, like “What goes with Hague Blue?”' },
          { title: 'A partner wallpaper post got about 500 views', body: 'Search-led posts grew followers far faster, so partner posts stay a small extra.' },
          { title: '67% of profile visitors followed, 13% went on to the app', body: 'The weak step is getting people to the site, so that’s what I’m fixing next: a bio link that goes straight to the page matching the post.' },
        ],
      },
      {
        type: 'stats',
        items: [
          { value: '44 → 780', label: 'followers in nine days' },
          { value: '171k', label: 'views on the best reel' },
        ],
      },
      {
        type: 'figure',
        images: [{ src: '/work/swatchmaker/reel-insights.webp', alt: 'Instagram reel insights for Farrow & Ball vs Dulux lookalikes: 362 likes, 36 reposts, 2.3K saves, 171,093 views, 107,058 viewers, 9 seconds average watch time and 624 follows', w: 1184, h: 1737 }],
        caption: 'The reel that took off: a Farrow & Ball to Dulux lookalike list, made by my agent after the first lookalike post showed promise.',
      },
      {
        type: 'chapter',
        heading: 'Building it with AI',
        body: (
          <>
            <p>
              SwatchMaker is where I learned to build. AI got me from an idea to something useful in five minutes,
              then did the grinding work: scraping thousands of colours, writing thousands of descriptions, rendering
              posts and reels.
            </p>
            <p>
              What it couldn’t do was notice the colours were fake, decide a description should fit on one line, or
              know that hitting space should feel like a game, and that was my bit.
            </p>
          </>
        ),
      },
    ],
  },
  {
    id: 'knot-a-problem',
    v2: true,
    teaser: 'A crochet pattern reader with no AI inside.',
    title: 'Knot a Problem',
    madeFor: 'For crocheters',
    bg: C.yellow,
    intro:
      'Crochet is my favourite hobby, but there’s no standard for a crochet pattern. Every designer writes their own way, so I kept getting stuck, and so did my granny, after sixty years of it. So I used tech to fix it: I designed and built a pattern reader that explains any row in plain English or draws it as a diagram. No AI inside, so it never guesses, and your pattern stays yours.',
    facts: [
      { label: 'My role', value: 'Design and build, solo' },
      { label: 'Timeline', value: '2 months, Jul to Sep 2026' },
      { label: 'AI in the app', value: 'None, on purpose' },
      { label: 'Built with', value: 'Claude Code, as my pair' },
      { label: 'First tester', value: 'My granny, 81' },
    ],
    link: { href: 'https://knotaproblem.app/', label: 'Visit knotaproblem.app' },
    hero: [
      k('tap-a-row', 'Tap a row for the help you need: a pattern row with Save my place, Diagram and Explain'),
      k('the-key', 'The Key: every stitch this pattern uses, explained in UK terms'),
    ],
    tldr: {
      points: [
        {
          label: 'The problem',
          body: 'There’s no standard for a crochet pattern. Every designer writes their own way, so even my granny, after sixty years, got stuck.',
        },
        {
          label: 'What I did',
          body: 'Designed and built a pattern reader where you tap the row that lost you and get it back in plain words, or as a diagram. No AI inside: every answer comes from rules I set, so it never guesses.',
        },
        {
          label: 'What I learned',
          body: 'Real patterns broke my rules all the time, so I worked in a tight loop: draw a real pattern, spot what’s wrong, fix the rule, test it. After catching one chart wrong three times, I added a check that tests every chart against the pattern’s own words.',
        },
        {
          label: 'The result',
          body: 'Live at knotaproblem.app, built in two months: over 600 commits and 88 test files behind every answer.',
        },
      ],
      stats: [
        { value: '600+', label: 'commits' },
        { value: '88', label: 'test files' },
        { value: '4', label: 'kinds of real pattern studied' },
        { value: '2', label: 'months, first commit to live' },
      ],
      images: [
        k('tap-a-row', 'Tap a row for the help you need: a pattern row with Save my place, Diagram and Explain'),
        k('the-key', 'The Key: every stitch this pattern uses, explained in UK terms'),
      ],
    },
    blocks: [
      {
        type: 'chapter',
        heading: 'The problem: crochet patterns have no standard',
        body: (
          <>
            <p>
              Every designer writes patterns their own way. Their own abbreviations, UK or US terms (they do say which,
              but it’s easy to forget when you come back to a pattern), every size crammed into brackets, repeats
              marked with stars, or brackets, or both. No two look alike, so you basically learn to read each one from
              scratch. And patterns are licensed: designers sell them for a living, so a pattern you’ve bought isn’t
              yours to share or upload just anywhere.
            </p>
            <p>
              It started with my granny. She’s crocheted for sixty years and still couldn’t remember what an increase
              repeat meant. Then my cousin started learning and kept getting stuck. Then I caught myself googling the
              same terms over and over, and when I asked my pals, they were all doing it too, or asking Claude. Losing
              your place in a PDF on your phone doesn’t help either.
            </p>
          </>
        ),
      },
      {
        type: 'figure',
        images: [k('plain-words', 'A confusing row of pattern text, and the same row explained in plain English')],
        caption: 'The kind of row that loses people, and the answer the app gives. It says what the stitches do, not just what the letters stand for.',
      },
      {
        type: 'chapter',
        heading: 'Turning the problem into questions',
        body: (
          <p>
            I designed for my granny first. She doesn’t need hand-holding, she needs it super easy to use and super
            easy to read. If it works for her it’ll work for anyone, so that shaped every question.
          </p>
        ),
      },
      {
        type: 'hmw',
        items: [
          'help someone understand any row of any pattern, whoever wrote it?',
          'explain a pattern without ever guessing at it?',
          'make it super easy to use, and super easy to read?',
          'help with a licensed pattern while keeping it private, and the designer’s?',
        ],
      },
      {
        type: 'text',
        heading: 'Why no AI inside',
        body: (
          <>
            <p>
              Crocheters have been really burned by AI, with fake patterns and photos of things nobody ever actually
              made. A chatbot will happily give you a confident answer that sounds right and then costs you a whole
              evening of unpicking, so I wanted this to never guess. Every explanation, diagram and stitch count is
              just code following the rules of crochet and reading the pattern’s own words and numbers, and if they
              don’t add up, it tells you.
            </p>
            <p>
              And because patterns are licensed, privacy really matters. A pattern you add is never published, shared
              or sold, it doesn’t have a public link, it’s checked as yours every time you open it, and nothing ever
              gets sent to an AI.
            </p>
          </>
        ),
      },
      { type: 'quote', text: 'A wrong answer is worse than no answer.' },
      {
        type: 'chapter',
        heading: 'The design: one tap, one answer',
        body: (
          <>
            <p>
              The whole app is built around one thing, tapping the row that’s lost you, and then you just get three
              options: save my place, show me a diagram, or explain it.
            </p>
            <p>
              Everything has big tap targets, and the designer’s PDF is shown exactly how they made it, so it never
              gets squished into something you don’t recognise. And because no two patterns are written the same,
              Easy-read lays them all out the same way, with the designer’s own words set bigger and calmer and only
              your size showing.
            </p>
          </>
        ),
      },
      {
        type: 'figure',
        images: [
          k('tap-a-row', 'Tap a row for the help you need: a pattern row with Save my place, Diagram and Explain'),
          k('the-key', 'The Key: every stitch this pattern uses, explained in UK terms'),
        ],
        caption: 'Tap a row and get three choices, nothing more. The Key explains every stitch this pattern uses, in its own terms.',
      },
      {
        type: 'figure',
        images: [k('diagrams', 'Three stitch diagrams drawn from pattern text: a star, a granny square and flat rows')],
      },
      {
        type: 'text',
        heading: 'Sweating the small stuff, for a bit of delight',
        body: (
          <p>
            If you put it down mid-row, it opens right where you left off, on your phone or your laptop. Tell it your
            size once and every line of a six-size pattern only shows your number, and tell it your hook and it works
            out how much yarn you’ll actually need, then suggests yarns that’ll work. None of these are massive
            features, they’re just little moments where something remembers for you so you can get on with
            crocheting.
          </p>
        ),
      },
      {
        type: 'figure',
        images: [
          k('your-place', 'A row counter on round 8, so you never lose your place'),
          k('your-size', 'Ch 70 (78, 86, 94, 102) becomes Ch 94 once you pick your size'),
        ],
      },
      {
        type: 'figure',
        images: [
          k('your-hook', 'Your hook, not the label’s: a 4.5 mm hook needs 860 m of yarn, not 765 m'),
          k('yarns', 'Yarns that will work, with how many balls of each you need'),
        ],
        caption: 'Your place, kept. Only your size, shown. Your hook, not the label’s, and yarns that will actually work.',
      },
      {
        type: 'chapter',
        heading: 'Iterating on stitch diagrams',
        body: (
          <p>
            The hardest bit by far was the diagrams, because drawing a pattern from its words alone means working out
            shapes the words never actually describe. If you take a ghost doily written out row by row, there’s just
            no way to know the curves from the text, so I learned that not every pattern can be drawn, which is a real
            shame.
          </p>
        ),
      },
      {
        type: 'pivot',
        before: {
          label: 'First idea',
          title: 'Draw the whole pattern',
          body: 'Some shapes, like a ghost doily’s curves, just aren’t in the words, and guessing them would break my one rule of never guessing.',
        },
        after: {
          label: 'What I changed',
          title: 'Draw the row you’re on instead',
          body: 'A single row can always be drawn, and honestly that’s what helps most when you’re stuck.',
        },
      },
      {
        type: 'text',
        heading: 'Testing with my granny didn’t go to plan',
        body: (
          <p>
            When I sat down to test it with her, her pattern was too big so nothing happened, and the sign-in link
            didn’t work for her either, so we never even got as far as the app. That was totally my set-up, not her,
            and it taught me to test the whole journey, from signing in to adding a real pattern, before worrying
            about the clever bits.
          </p>
        ),
      },
      {
        type: 'text',
        heading: 'Drawing crochet, one rule at a time',
        body: (
          <p>
            Getting a diagram right means getting all of crochet’s symbols right, and there are loads. Every stitch
            has to be drawn at its own height, an increase is one V sitting on its stitch, a decrease’s legs land on
            the two stitches it uses up, and every row sits on the row below, so that row changes how the next one
            gets drawn. I tested with all kinds of real patterns, from a filet blanket to a mosaic chart to a vest in
            six sizes, and went round the loop around 80 times on the diagrams alone.
          </p>
        ),
      },
      {
        type: 'text',
        heading: 'Render, look, fix, again',
        body: (
          <>
            <p>
              With no AI to fill in the gaps, I had to teach the code the rules of crochet, one at a time. I studied
              how real designers write: a filet blanket with its own abbreviations, a vest in six sizes, a mosaic
              chart, a chart made in Excel.
            </p>
            <p>
              The loop was always the same: draw a real pattern, stare at it, spot what’s wrong, write the rule and
              draw it again, over and over. After catching the same chart wrong three times in one sitting, I added a
              checklist so every finished chart now gets checked against the pattern’s own words, like its stitch
              counts and its “repeat rows 2–5”.
            </p>
          </>
        ),
      },
      {
        type: 'chapter',
        heading: 'The outcome',
        body: (
          <p>
            Knot a Problem is live at knotaproblem.app. Behind every answer it gives is a rule, and behind every rule is
            a test.
          </p>
        ),
      },
      {
        type: 'stats',
        items: [
          { value: '600+', label: 'commits' },
          { value: '88', label: 'test files' },
          { value: '4', label: 'kinds of real pattern studied' },
          { value: '2', label: 'months, first commit to live' },
        ],
      },
      {
        type: 'chapter',
        heading: 'What I learned',
        body: (
          <>
            <p>
              <strong>Easy for one person made it easy for everyone.</strong> Designing for my granny gave me the
              tap-a-row gesture, and that turned out to be the simplest way in for anyone.
            </p>
            <p>
              <strong>Saying no to AI in the product made AI in my process more useful.</strong> Not guessing meant
              hundreds of exact rules with a test for each, which is exactly the kind of work AI is brilliant at. AI
              did a lot of the typing and I did the looking, spotting what was off, deciding what the rule should be
              and saying when it was good enough.
            </p>
            <p>
              <strong>What’s next:</strong> launching it on social, then testing with more crocheters beyond my
              family.
            </p>
          </>
        ),
      },
    ],
  },
  {
    id: 'crumbs',
    v2: true,
    teaser: 'A calorie diary that never makes you wait.',
    title: 'Crumbs',
    madeFor: 'For our household',
    bg: C.green,
    intro:
      'I hate MyFitnessPal. Every time you add a food it plays a little animation that lasts about a second, which is fine once, and maddening when you’re logging a whole meal. So I built our own calorie diary: you snap your plate, a receipt or a label and Claude works it out, and everything in it is tuned to how we actually eat.',
    facts: [
      { label: 'My role', value: 'Design and build, solo' },
      { label: 'Made for', value: 'Me and my other half' },
      { label: 'Built with', value: 'Claude Code' },
      { label: 'AI in the app', value: 'Claude, only when needed' },
      { label: 'Food data', value: 'Open Food Facts UK' },
    ],
    tldr: {
      points: [
        { label: 'The problem', body: 'Every food tracker I tried made me wait on every add, didn’t know what we actually buy, and didn’t care about the things I care about.' },
        { label: 'What I did', body: 'Designed and built our own: snap a plate and Claude works it out, nothing animates in your way, and it flags ultra-processed and high FODMAP food.' },
        { label: 'What I learned', body: 'Using it every day shows you things no spec would. The logging sheet and the phone keyboard took four goes to get right, including putting it back how it was.' },
        { label: 'The result', body: 'We log with it every day. It went from first version to on our phones in two days, and it’s had 49 updates since.' },
      ],
      images: [
        cr('diary', 'The Crumbs diary: today’s meals, with calories and a running total for the day'),
        cr('kitchen', 'The kitchen: foods we eat often, ready to add in one tap'),
        cr('progress-last', 'Progress: calories over the last few weeks against the daily target'),
      ],
      stats: [
        { value: '0', label: 'animations to wait for' },
        { value: '2', label: 'days from first version to our phones' },
        { value: '49', label: 'updates in seven weeks' },
        { value: '1', label: 'tap to send a meal to my other half' },
      ],
    },
    blocks: [
      {
        type: 'chapter',
        heading: 'The problem: slow food trackers',
        body: (
          <>
            <p>
              MyFitnessPal drives me up the wall. Every time you add
              a food it plays an animation that lasts about a second, which doesn’t sound like much until you’re
              logging a coffee, a crumpet and a yoghurt one after the other and sitting there waiting for it each
              time.
            </p>
            <p>
              It also doesn’t know anything about us. It doesn’t know which bread we buy, so every snap is a guess at
              a generic version, and it doesn’t care about the things I care about, like how much ultra-processed food
              I’m eating, or which foods are high FODMAP. And my other half hates tracking full stop, so getting him to
              log anything was never going to happen.
            </p>
          </>
        ),
      },
      {
        type: 'hmw',
        items: [
          'make logging three things as quick as logging one?',
          'make a snapped plate accurate without weighing everything?',
          'let someone who hates tracking still have a diary?',
          'build it around how we eat, not how an app thinks we should?',
        ],
      },
      {
        type: 'chapter',
        heading: 'Designing for one household',
        body: (
          <>
            <p>
              This is my favourite thing about building with AI: you can make software that works exactly how you
              need it to, for an audience of two. I made the first version in a day, and it was on both our phones the
              next, running on our own server with one shared passcode and everyone’s diary kept separate.
            </p>
            <p>
              The whole app is built around getting food in quickly. You can snap it, type it like you’d say it
              (“2 oreos and a babybel”), scan a barcode or search, and the things you have all the time sit right at
              the top so they’re one tap away.
            </p>
          </>
        ),
      },
      {
        type: 'figure',
        images: [
          cr('diary', 'The Crumbs diary: 1,061 of 1,900 kcal today, with protein, carbs and fat, and buttons to search, type or snap food'),
          cr('type', 'The logging sheet: pick a meal, tap something you have again, or type something new and Work it out'),
          cr('search', 'Search, with the foods you’ve had before at the top, each with a one-tap add button'),
        ],
        frame: true,
        caption: 'The diary, the logging sheet and search. Nothing animates in your way, and your usuals are always one tap away.',
      },
      {
        type: 'chapter',
        heading: 'Speed: no waiting',
        body: (
          <>
            <p>
              The rule I set myself was that the app should never make you wait for it. There are no animations
              between you and the next food, and the screen updates the moment you tap rather than waiting for the
              server to answer, so logging three things really is as quick as logging one.
            </p>
            <p>
              It learns your habits as you go, so the foods you have most sit at the top, there’s a “same as
              yesterday” for each meal, and you can build up a meal in a basket before adding it all at once, with the
              things you usually have alongside it suggested first. In the evening it asks “forget anything?” and
              lists the regulars that aren’t in yet, because the snack you forgot is usually the same snack.
            </p>
          </>
        ),
      },
      {
        type: 'pivot',
        before: {
          label: 'First version',
          title: 'Ask Claude about everything',
          body: 'Every typed food went to Claude, so even the simple ones took a few seconds and cost a little each time.',
        },
        after: {
          label: 'What I changed',
          title: 'Only ask Claude when it’s needed',
          body: 'Foods it already knows match instantly, packets come from Open Food Facts first, and Claude only steps in for photos and the genuinely new stuff.',
        },
      },
      {
        type: 'chapter',
        heading: 'Accuracy: real food data',
        body: (
          <>
            <p>
              The genius bit, if I say so myself, is the Kitchen. When we do the big shop I snap the receipt, and
              Crumbs learns the exact products we buy, so when I snap my dinner later it knows it’s our bread and our
              yoghurt, not a generic one. You can snap the fridge and the cupboards too, and then “What can I have?”
              suggests meals from what’s actually in that fit what’s left of your day.
            </p>
            <p>
              When you snap a plate, Claude only asks a follow-up when the answer changes the total, like whether there
              was oil in the pan, rather than quizzing you about everything. And if you log something from a chain like
              Greggs or Pret that isn’t in the food database, it looks up their official nutrition online instead of
              guessing.
            </p>
          </>
        ),
      },
      {
        type: 'figure',
        images: [
          cr('kitchen', 'The Kitchen tab: snap the fridge, add a big shop receipt, and saved meals and recipes'),
          cr('diary-tags', 'Diary entries tagged UPF, with a running count of ultra-processed and high FODMAP food today'),
          cr('progress-last', 'Progress: a week of bars under a 1,900 kcal target, averaging 1,590 a day, with a trend weight'),
        ],
        frame: true,
        caption: 'The Kitchen knows what we buy, every food is quietly checked for ultra-processed and high FODMAP, and Progress shows the week.',
      },
      {
        type: 'chapter',
        heading: 'Features we actually need',
        body: (
          <>
            <p>
              Every food gets checked for whether it’s ultra-processed and whether it’s high FODMAP, and the diary
              keeps a running count for the day against a limit I set. You can tap a tag to see why it was flagged,
              and if it’s got one wrong you can overrule it, because a flag you can’t argue with stops being helpful
              very quickly.
            </p>
            <p>
              And for my other half, who would rather do literally anything than track, I can send a meal straight to
              his diary in one tap when we’ve eaten the same thing. The fridge, the shopping and our saved meals are
              shared, but our diaries are our own.
            </p>
          </>
        ),
      },
      {
        type: 'quote',
        text: 'Software that works exactly how you need it to, for an audience of two.',
      },
      {
        type: 'chapter',
        heading: 'Improving it through daily use',
        body: (
          <>
            <p>
              Because we use it every single day, every rough edge shows up fast. The logging sheet and the phone
              keyboard took me four goes to get right: the text box kept disappearing behind the keyboard, then a tap
              in it closed the sheet, and one of my “fixes” made it worse, so I put it back how it was and made it
              taller instead. It’s not glamorous, but it’s the difference between an app you use and one you give up
              on.
            </p>
            <p>
              I learned to protect the data too. Losing someone’s diary is the worst thing this app could do, so it
              refuses any save that would wipe your settings, keeps a daily backup, and lets you restore earlier
              settings or download everything you’ve logged. And when Claude can’t answer, it says exactly why, rather
              than a vague “something went wrong”.
            </p>
          </>
        ),
      },
      {
        type: 'stats',
        items: [
          { value: '0', label: 'animations to wait for' },
          { value: '2', label: 'days from first version to our phones' },
          { value: '49', label: 'updates in seven weeks' },
          { value: '1', label: 'tap to send a meal to my other half' },
        ],
      },
      {
        type: 'chapter',
        heading: 'What’s next',
        body: (
          <>
            <p>
              Crumbs can now invite other households, each completely private and running on their own Claude key, so
              friends can have their own version without ever seeing ours. It’s still built for one house first, and
              I’d like to keep it that way, because that’s exactly why it works.
            </p>
          </>
        ),
      },
    ],
  },
  {
    id: 'trint',
    v2: true,
    teaser: 'Design principles, crits and a mobile design sprint: helping a design team work better together.',
    title: 'Trint',
    madeFor: 'Senior Product Designer',
    bg: C.blue,
    intro:
      'Trint turns speech into text for journalists and content creators. I joined as a Senior Product Designer, and alongside the design work I helped change how we worked as a design team: principles we wrote together, regular crits, and a design sprint to rethink the mobile app.',
    facts: [
      { label: 'Role', value: 'Senior Product Designer' },
      { label: 'At Trint', value: 'Dec 2020 – Apr 2021' },
      { label: 'Squads', value: 'Mobile, growth, onboarding and enterprise' },
      { label: 'I introduced', value: 'Design principles, crits and Shape Up' },
    ],
    tldr: {
      points: [
        { label: 'The context', body: 'Designers sat inside squads, and I ended up working across all of them. Each one had its own idea of what good looked like.' },
        { label: 'What I did', body: 'Ran a workshop where the team wrote our design principles together, and set up crits with a simple template anyone could run.' },
        { label: 'The big project', body: 'Led the mobile squad through a design sprint. Podcasters told us they hated posting on social, so we designed an app that pulls the best moments out of a recording and turns them into posts.' },
        { label: 'The result', body: 'A shared language for design decisions, and a regular habit of feedback that stuck after I left.' },
      ],
    },
    blocks: [
      {
        type: 'chapter',
        heading: 'The context: working across every squad',
        body: (
          <>
            <p>
              Designers at Trint sat inside squads: mobile, growth, onboarding and enterprise. Before long I was working across all of them, which gave me a great view of the whole product. It also showed me how differently each squad made decisions, and how rarely we designers got to see each other&rsquo;s work.
            </p>
            <p>So alongside the design work, I set out to give us a shared idea of what good looked like, and a regular place to give each other feedback.</p>
          </>
        ),
      },
      {
        type: 'pivot',
        before: { label: 'When I joined', title: 'Every squad for itself', body: 'Each squad had its own idea of good design, and feedback happened when it happened.' },
        after: { label: 'What I changed', title: 'Shared principles, regular crits', body: 'Principles we wrote together, and crits with a format anyone could run.' },
      },
      {
        type: 'chapter',
        heading: 'Writing our design principles',
        body: (
          <>
            <p>
              I didn&rsquo;t want to write principles on my own and hand them over, because nobody uses principles they didn&rsquo;t help make. So I ran a workshop. Everyone added sticky notes about what they thought good design at Trint meant, and then we grouped them into themes.
            </p>
            <p>
              Before we started, we agreed what makes a good principle. It&rsquo;s memorable, it helps you say no, it isn&rsquo;t a truism (&ldquo;make users happy&rdquo;), and it applies to everything we make.
            </p>
          </>
        ),
      },
      {
        type: 'notes',
        caption: 'Some of the themes from the workshop board, redrawn.',
        groups: [
          { label: 'Cognitive load', notes: ['Do more with less', 'Simple to use', 'Recognition, not recall', 'One thing to do at a time'] },
          { label: 'Focus on user needs', notes: ['Ask why first', 'Design for real needs, based on research', 'Add value, not features', 'Design with data'] },
          { label: 'Testing', notes: ['Test early, test often', 'Hypothesise and validate', 'We assume, test and iterate'] },
          { label: 'Launch early and iterate', notes: ['Good enough', 'Shipped is better than perfect'] },
          { label: 'Accessibility', notes: ['An inclusive culture, reflected in our designs', 'Solve for the majority'] },
          { label: 'Content and copy', notes: ['Copy is UX', 'Design tells stories'] },
        ],
      },
      {
        type: 'text',
        heading: 'The five principles we landed on',
        body: <p>The aim was to build confidence in our decisions, keep the product consistent across squads, and (hopefully) cut down the debates.</p>,
      },
      {
        type: 'cards',
        numbered: true,
        items: [
          { title: 'Focus on our users’ needs', body: 'We design for real needs, based on research and data. We deliver value, not features, and we always ask why.' },
          { title: 'Reduce cognitive load', body: 'Trint is intuitive, not learned. We never overwhelm people with choice: we like constraints, and we do more with less.' },
          { title: 'Optimise for efficiency', body: 'Easy for beginners, and lets experts work even faster. We always design to make people’s jobs easier.' },
          { title: 'Design for anyone', body: 'Trint is accessible and inclusive, because that’s better for everyone.' },
          { title: 'Iterate and validate', body: 'We assume, test and iterate based on feedback. Shipped is better than perfect.' },
        ],
      },
      {
        type: 'chapter',
        heading: 'Setting up design crits',
        body: (
          <p>
            I also set up regular design crits, with a template so anyone could run one. Before you share, you answer four questions, so everyone knows what kind of feedback you need. The level of detail you show sets the feedback you get: it&rsquo;s hard to talk about the experience when everyone&rsquo;s looking at the colours.
          </p>
        ),
      },
      {
        type: 'cards',
        items: [
          { title: 'What are you showing?', body: 'For example, a new recording screen for mobile.' },
          { title: 'What problem or opportunity is it addressing?', body: 'And is there a number on it, like more people starting a free trial?' },
          { title: 'What stage is it at?', body: 'Concept and UX, or solution and UI.' },
          { title: 'What feedback do you want?', body: 'Which idea is most likely to work, or accessibility, visual balance, or use of the design system.' },
        ],
      },
      {
        type: 'text',
        body: (
          <p>
            Everyone had a role. A facilitator kept the discussion on topic, summarised the feedback and made sure everyone had their say. Feedback went on sticky notes, right on the screenshots. And we invited the right people: whoever was signing off the project, the core team and other designers, but not too many. My favourite tip from the template was this one.
          </p>
        ),
      },
      { type: 'quote', text: 'Walk in with a strong opinion, loosely held.' },
      {
        type: 'chapter',
        heading: 'Rethinking the mobile app',
        body: (
          <>
            <p>
              The brief was refreshingly honest: we have an app, it isn&rsquo;t good, redo it. I led the mobile squad through a Google design sprint, grounding our choices in user research and the business numbers.
            </p>
            <p>
              We talked to content creators, mostly podcasters, and the same problem came up again and again. They hated posting on social. After recording an episode, finding the right snippets to share took ages. So we designed an app that pulls the best moments out of a recording and turns them into posts for every social channel. It was such a good one to work on.
            </p>
          </>
        ),
      },
      {
        type: 'hmw',
        items: ['help creators find the best moments in a recording, without listening back?', 'turn one recording into posts for every social channel?'],
      },
      {
        type: 'pivot',
        before: { label: 'The old app', title: 'Transcription on your phone', body: 'An app that did what the website did, just smaller.' },
        after: { label: 'What we designed', title: 'From recording to social posts', body: 'Pull out the best moments, then make content for every channel, in one place.' },
      },
      {
        type: 'chapter',
        heading: 'The result',
        body: (
          <p>
            The principles and crits stuck. We had a shared language for design decisions, fewer debates, and a regular habit of showing work early. I was only at Trint for a few months before I joined Graphy, and I&rsquo;m proud of how much changed in that time.
          </p>
        ),
      },
    ],
  },
  {
    id: 'geckoboard',
    v2: true,
    teaser: 'Grouping for TV dashboards: updating a 12-year-old interface so key metrics are unmissable.',
    title: 'Geckoboard',
    madeFor: 'My first project there',
    bg: C.pink,
    intro:
      'Geckoboard puts a team’s key metrics on an office TV or big-screen monitor in minutes. My first project there was updating a 12-year-old interface, so the dashboards people made were easier to read, at a glance and from across the room.',
    facts: [
      { label: 'At Geckoboard', value: 'Aug 2018 – Dec 2020' },
      { label: 'The team', value: 'A product owner, a front-end engineer and me' },
      { label: 'I did', value: 'Research, prototyping, testing, UX and UI design' },
    ],
    tldr: {
      points: [
        { label: 'The problem', body: 'Customers’ dashboards were hard to read: up to 36 widgets all the same size, no sense of what belonged together, and lots of repeated text.' },
        { label: 'What I did', body: 'Talked to around 20 customers, proved the product itself was the problem, sketched with senior colleagues, and designed grouping.' },
        { label: 'How I work', body: 'Fast prototypes with our front-end engineer, testing a lot, and all three of us taking turns to lead sessions.' },
        { label: 'The result', body: 'Grouping shipped as part of a full company rebrand. Making a group was easy, and ungrouping was a one-time learn.' },
      ],
      stats: [
        { value: '~20', label: 'customer calls' },
        { value: '36', label: 'widgets on one dashboard, all the same size' },
        { value: '12', label: 'years old: the interface we updated' },
        { value: '3', label: 'of us on the team' },
      ],
      images: [
        { src: '/work/geckoboard/prototypes.webp', alt: 'Our prototype site: a long list of interactive prototypes next to screenshots of them', w: 2000, h: 1499, cutout: true },
      ],
    },
    blocks: [
      {
        type: 'chapter',
        heading: 'The problem: dashboards were hard to read',
        body: (
          <p>
            We wanted our customers to make great dashboards: ones that look good, show what&rsquo;s related and what matters most, and that anyone walking past the TV can understand. A lot of them didn&rsquo;t.
          </p>
        ),
      },
      {
        type: 'dashBefore',
        caption: 'A typical customer dashboard from before, redrawn with made-up names and numbers. Every widget is the same size, the same people appear twice, and nothing shows what belongs together.',
      },
      {
        type: 'chapter',
        heading: 'Research: 20 customer calls',
        body: (
          <>
            <p>
              I had calls with around 20 customers and asked them to talk me through their dashboard and why they&rsquo;d made each decision. It led to lots of questions. What did they think I&rsquo;d see as most important? Was it clear those two were related? And general understanding too, like a red colour scheme when red is our warning state.
            </p>
            <p>
              I also went through our bank of customer screenshots, and put everything into AirTable so I could rank the problems and cross-reference them.
            </p>
          </>
        ),
      },
      {
        type: 'cards',
        caption: 'How I reviewed each dashboard in AirTable, redrawn: notes, then the common issue it showed.',
        items: [
          { title: 'A sales team’s dashboard', body: 'How useful is the stages widget? What’s “unaccounted”? Why are there numbers in all four corners?', tag: 'Space not used well' },
          { title: 'A founder’s overview', body: 'The least important content is top left, the most valuable spot on the screen.', tag: 'Not the best visualisation' },
          { title: 'A marketing dashboard', body: 'They’ve tried to separate their groups visually, but it just doesn’t look nice.', tag: 'Same data shown twice' },
          { title: 'A support team’s calls', body: 'Would an 8-column grid have been better? A table might have suited calls by country.', tag: 'Not the best visualisation' },
        ],
      },
      {
        type: 'text',
        heading: 'The biggest problems, by how often they came up',
        body: <p>Ranked by how many dashboards had each one.</p>,
      },
      {
        type: 'cards',
        numbered: true,
        items: [
          { title: 'No sense of relationships', body: 'Nothing showed which metrics belonged together.' },
          { title: 'Cognitive overload', body: 'Some dashboards had up to 36 widgets, all the same size. It was hard to know where to look, or what mattered.' },
          { title: 'Repeated text in titles', body: 'The same descriptions and dates, over and over.' },
          { title: 'Numbers not using their space', body: 'Lots of empty space, on a screen where space is precious.' },
          { title: 'Misaligned numbers', body: 'Hard to compare and scan metrics.' },
        ],
      },
      {
        type: 'chapter',
        heading: 'Could we fix it without building anything?',
        body: (
          <>
            <p>
              Before going any further, my product manager and I took some of the worst dashboards and tried to make them better using the product as it was. We wanted to be sure the problem was the product, not how we were teaching people to use it. Maybe we didn&rsquo;t need to build anything new, and could guide people to better dashboards instead.
            </p>
            <p>
              We could make them a little better. One support team&rsquo;s dashboard came out much tidier, rearranged into Today, Weekly and Monthly columns. But it was still really hard to see relationships, and there was still lots of repetition. If we, the dashboard design professionals, couldn&rsquo;t make something we thought was great, we needed to make bigger changes.
            </p>
          </>
        ),
      },
      {
        type: 'pivot',
        before: { label: 'One option', title: 'Teach people to make better dashboards', body: 'Guides and education, with no changes to the product.' },
        after: { label: 'What we learned', title: 'Change the product', body: 'Even we couldn’t make a great dashboard with the tools as they were.' },
      },
      {
        type: 'chapter',
        heading: 'Sketching with colleagues',
        body: (
          <>
            <p>
              This was my first project at Geckoboard. I had lots of ideas, but senior stakeholders and longer-standing colleagues knew far more about the domain and the tech. So I invited them to sketch their ideas with me, and after the first round a clear pattern came out.
            </p>
          </>
        ),
      },
      {
        type: 'figure',
        images: [{ src: '/work/geckoboard/sketches.webp', alt: 'Hand-drawn dashboard sketches: one big number, line charts, gauges, and groups labelled Monthly and Weekly', w: 1592, h: 1274, cutout: true }],
        caption: 'Some of the sketches. The same ideas kept coming up: one big number, related things together.',
      },
      {
        type: 'cards',
        items: [
          { title: 'Group related metrics' },
          { title: 'The most important metrics bigger, and higher up' },
          { title: 'Uniform, scannable metrics' },
          { title: 'Bigger visualisations, readable from across the room' },
        ],
      },
      {
        type: 'text',
        body: (
          <p>
            I turned the sketches into a rough but ideal end result, using the data from one of our customers&rsquo; dashboards. It was clear grouping was the big win, because it solves several problems at once: it shows relationships, cuts repeated text in titles, and lowers the cognitive load.
          </p>
        ),
      },
      { type: 'hmw', items: ['show which metrics belong together, at a glance and from across the room?'] },
      {
        type: 'chapter',
        heading: 'Prototyping and testing',
        body: (
          <>
            <p>
              Once we were sure about grouping, we started prototyping and testing the best way to build a grouped dashboard. I worked closely with our front-end engineer: we made fast prototypes, tested them, and changed them quickly. I even helped build some of the React components (very slowly!) and paired on the changes we needed.
            </p>
            <p>
              We were such a small team that we were testing a lot, and we took it in turns to lead the sessions. That meant all of us saw the pain points first-hand and came to the same conclusions together.
            </p>
          </>
        ),
      },
      {
        type: 'figure',
        images: [{ src: '/work/geckoboard/prototypes.webp', alt: 'Our prototype site: a long list of interactive prototypes, like drag to add metrics, merge and split groups and focused group, next to screenshots of them', w: 2000, h: 1499, cutout: true }],
        caption: 'Our prototype site. Over 20 interactive prototypes, from drag to add metrics to merging and splitting groups.',
      },
      {
        type: 'cards',
        caption: 'What testing taught us.',
        items: [
          { title: 'Grouping was too heavy-handed', body: 'We were testing with customers used to a dashboard without groups. Groups needed to be a layer on top, so you could still make a dashboard without any.' },
          { title: 'Moving a group, or what’s inside it?', body: 'People couldn’t tell when they’d move the whole group and when they’d move the widgets in it.' },
          { title: 'Locking groups didn’t help', body: 'We tried locking and unlocking groups, but it was too confusing.' },
          { title: 'Our favourite: a sidebar that changes with you', body: 'It showed options for the whole dashboard, a group, or one widget, depending on what you were focused on.' },
        ],
      },
      {
        type: 'chapter',
        heading: 'Shipping without the sidebar',
        body: (
          <>
            <p>
              The sidebar wasn&rsquo;t going to make the first version. After a change in teams, our VP of Product took over and wanted to go ahead without it. That meant relying on hover and selected states to show people where they were, and I had to quickly design a version that worked as well as it could.
            </p>
            <p>
              That worried me, because the sidebar had done so well in testing. But early testing went well. Nobody struggled to make a group: you just drag one widget on top of another. Ungrouping was a bit harder the first time, but everyone got there, and it&rsquo;s a one-time learn.
            </p>
          </>
        ),
      },
      {
        type: 'pivot',
        before: { label: 'What tested best', title: 'A sidebar that changes with context', body: 'Options for the dashboard, a group or a widget, depending on your focus.' },
        after: { label: 'What we shipped first', title: 'Hover and selected states', body: 'Drag a widget onto another to group them, with clear states to show where you are.' },
      },
      {
        type: 'chapter',
        heading: 'Result and reflection',
        body: (
          <>
            <p>
              This was a long-running project. I don&rsquo;t think anyone had quite grasped the technical side before we set out, and we learned a lot along the way. Since then, I always get engineers digging into the technical side as early as I can.
            </p>
            <p>
              Then came another curveball: a full company rebrand. My plans for an MVP and small, steady changes made way for one big reveal, so grouping launched with the new brand. Ta-da!
            </p>
          </>
        ),
      },
      {
        type: 'dashAfter',
        caption: 'After: a grouped dashboard in the new brand, redrawn. Related metrics sit together under one title and time period, and the most important number is the biggest thing on the screen.',
      },
      {
        type: 'dashBefore',
        caption: 'And how they looked before.',
      },
    ],
  },
];
