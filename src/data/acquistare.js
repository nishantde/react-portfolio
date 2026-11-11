export const acquistare = {
  eyebrow: 'Case Study · B2B UX & Front-End Development',
  title: 'Acquistare',
  lede: 'Reimagining the digital procurement experience for global industrial projects; creating a streamlined platform that simplifies complex sourcing and supply chain operations.',
  banner: {
    src: '/images/case-study-banner-acquistare.png',
    alt: 'Acquistare homepage on a laptop',
  },
  meta: [
    { label: 'Role', value: 'Freelance UI/UX Developer' },
    { label: 'Timeline', value: '2026' },
    { label: 'Platform', value: 'HTML, CSS, and JavaScript' },
    { label: 'Scope', value: 'Full Redesign & Development' },
  ],
  overviewHeadline:
    'Acquistare Limited is a UK purchasing company. It sources industrial materials and equipment for international projects. A buyer sends a specification or a bill of materials which the company quotes.',
  overview: [
    'The company already had a website. It did not accurately represent the work. The notes I was given were colour, spacing, and typography, and the contact area was too thin for the way the company sells. A buyer needs a place to send a requirement.',
    'I designed the interface in Figma and built the front end from those layouts. Six pages, desktop and mobile, as a static site. The case study outlines the research process and the ideology behind what contributed towards the decision process, as well as how the interface changed.',
  ],
  overviewImage: {
    src: '/images/case-study-acquistare-before-after-comparison.gif',
    alt: 'Before and after of the Acquistare homepage',
  },
  pagesIntro:
    "The website includes six pages: Home, Products, Services, Industries, About, and Contact. The case study highlights four of them. To keep the enquiry journey straightforward, the form is available on the Home and Contact pages, while the remaining pages direct visitors to Contact when they're ready to get in touch. This avoids repeating the same form across every page.",
  pages: [
    {
      title: 'Home',
      body: 'The homepage introduces the company and what it offers right from the start. From there, visitors can explore the product families, purchasing support, six industry sectors, sourced brands, and how the quotation process works. It also includes a brief introduction to the company and a set of frequently asked questions, before leading visitors towards the enquiry form.',
      src: '/images/case-study-ui-acquistare-home-page.jpg',
      alt: 'Acquistare homepage on desktop and mobile',
    },
    {
      title: 'Services',
      body: 'This page explains the purchasing support available, from the initial requirement through to delivery. It walks visitors through the quotation process, outlines the information needed to get started, and highlights the industries the company works with. Rather than adding another form here, the page directs interested visitors to Contact to submit their enquiry.',
      src: '/images/case-study-ui-acquistare-services-page.jpg',
      alt: 'Acquistare services page on desktop and mobile',
    },
    {
      title: 'Industries',
      body: 'The page covers six key sectors: Oil and Gas, Power, Telecommunications, Information Technology, Automotive, and General Consumer Goods. Each sector includes guidance on the details buyers should share when making an enquiry, helping them understand what information is useful from the outset. All enquiry links lead to the Contact page, keeping the process consistent across the site.',
      src: '/images/case-study-ui-acquistare-industries-page.jpg',
      alt: 'Acquistare industries page on desktop and mobile',
    },
    {
      title: 'Contact',
      body: 'The Contact page brings together the company\'s contact details and the full sourcing enquiry form. The form collects the essential information needed to understand a requirement, including who\'s making the enquiry, how they\'d prefer to be contacted, product requirements or specifications, any supporting files, and the relevant industry sector. The submission button reads "Send sourcing enquiry", making the next step clear. Once submitted, visitors see a confirmation that their requirement has been received. I kept this message simple and accurate, rather than introducing an order number or reference that the system doesn\'t actually generate.',
      src: '/images/case-study-ui-acquistare-contact-page.jpg',
      alt: 'Acquistare contact page on desktop and mobile',
    },
  ],
  board: {
    eye: 'Sourced brands',
    title: 'Industrial procurement for international projects',
    body: 'UK purchasing and supply-chain support for projects that need industrial materials and equipment. Share a specification or a bill of materials to start a quotation.',
    buttonEye: 'Button · Inter 400',
    button: 'Send sourcing enquiry',
    notes: ['Hover #006F72', '160ms · no bounce', 'IBM Plex Mono for eyebrows'],
  },
  colourIntro:
    'The colour palette balances a professional, understated look with enough contrast to make important elements stand out. The deep ink and warm cream create a calm, grounded foundation, while teal brings a subtle sense of energy and draws attention to key actions, particularly the enquiry buttons. White surfaces, muted text, and soft divider lines help organise the content without introducing unnecessary visual noise, keeping the overall experience clean, approachable, and easy to navigate.',
  swatches: [
    { name: 'Ink', hex: '#0C1D26', job: 'Header, footer, hero panels, and the page curtain', fill: '#0C1D26' },
    { name: 'Cream', hex: '#F3F2ED', job: 'Page background', fill: '#F3F2ED' },
    { name: 'Paper', hex: '#FFFFFF', job: 'Form surfaces, and some cards', fill: '#FFFFFF' },
    { name: 'Teal', hex: '#007F82', job: 'Primary buttons', fill: '#007F82' },
    { name: 'Teal, hover', hex: '#006F72', job: 'Button hover, lasting under 200 milliseconds', fill: '#006F72' },
    { name: 'Muted', hex: '#5E6B70', job: 'Secondary text', fill: '#5E6B70' },
    { name: 'Rule', hex: '#CED4D1', job: 'Hairlines, spanning the width of the container', fill: '#CED4D1' },
  ],
  typeIntro:
    'The typography uses Inter for both headings and body text, keeping the overall experience consistent and easy to read. Button labels use a regular font weight to maintain a clean, understated appearance. IBM Plex Mono is used for smaller interface elements, including eyebrow text, breadcrumbs, and the "required" note on the form. Letter spacing is kept at its default throughout to preserve a natural reading rhythm.',
  typeRows: [
    { meta: 'Page title · Inter Bold · 52px · −3.7px letter spacing', sample: 'title', text: 'Industrial procurement for international projects' },
    { meta: 'Section heading · Inter Bold · 36px · −1.8px letter spacing', sample: 'section', text: 'Sectors we work in' },
    { meta: 'Body · Inter Regular · 16px', sample: 'body', text: 'Share a specification or a bill of materials to start a quotation.' },
    { meta: 'Eyebrow · IBM Plex Mono Regular · 13px', sample: 'eye', text: 'Sourced brands' },
  ],
  spacing: [
    'The layout uses a wide desktop container with flexible side gutters, giving the content room to breathe without stretching it too far across the screen. The built website uses a maximum container width of 1560px, with 40px of inner spacing on desktop and 24px gutters on mobile.',
    'Spacing between sections is generous enough to create a clear visual separation and make the content easier to navigate, while still keeping the overall page feeling connected and purposeful.',
  ],
  betweenHeadline:
    'Designed and built. Six core pages, a sourcing enquiry on Home and on Contact, and one type and colour system used across the site.',
  between: [
    'A full page reload felt a little abrupt and, in the preview, also created an awkward blank gap. The approach that worked better was to keep the page in place and make the transition feel more seamless.',
    "While it is on screen, the next page loads in the background. Once it's ready, the main content updates, the URL changes, and the view moves back to the top. The panel then slides out to the left, revealing the new page. For links that simply take someone to another section of the same page, this transition isn't needed, so they behave as normal.",
    'Scrolling is kept native, too. I wanted the experience to feel responsive and familiar, particularly on specification-heavy pages. Adding a weighted smooth-scroll effect could make navigation feel sluggish and interfere with the sticky header.',
  ],
  betweenImage: {
    src: '/images/case-study-acquistare-page-transition.gif',
    alt: 'The ink panel covering the page as Acquistare changes pages',
  },
  next: { href: '/tiivra', name: 'TIIVRA – Performance Riding Gear' },
}