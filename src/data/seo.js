import { CONTACT, PROJECTS } from './portfolio'
import { absoluteUrl } from './site'

export const SITE_NAME = 'Parag Sharma'

export const ABOUT_FAQS = [
  {
    question: 'What results have you delivered?',
    answer:
      'I have scaled platforms serving 800K+ users and 60M+ records, helped grow monthly active users from 10K to 80K, cut page-load time from 10–15 seconds to 2–4 seconds, and reduced release time from 5 hours to 30 minutes.',
  },
  {
    question: 'What makes your engineering leadership different?',
    answer:
      'I stay hands-on with architecture and production delivery while leading teams, and I measure success in speed, reliability, engagement, and release quality.',
  },
  {
    question: 'Where are you based?',
    answer: 'New Delhi, India, with recent work in Gurgaon.',
  },
]

export const SERVICES_FAQS = [
  {
    question: 'What kind of engineering problems do you take on?',
    answer:
      'Architecture, platform scale, delivery speed, and AI-enabled product features for teams that need a hands-on senior engineer or technical lead.',
  },
  {
    question: 'Do you work across both backend and frontend?',
    answer:
      'Yes. My core strength is backend and architecture, with full-stack delivery in React, JavaScript, and related frontend technologies.',
  },
]

export const CORE_PAGES = [
  {
    path: '/',
    title: 'Parag Sharma | Senior Software Engineer & AI Technical Lead',
    description:
      'Parag Sharma is a Senior Software Engineer and AI Technical Lead who builds AI-enabled products, scales platforms for 800K+ users, and leads 15+ engineers.',
    h1: 'Parag Sharma, Senior Software Engineer and Technical Lead',
    summary:
      'Senior Software Engineer and Technical Lead with 8.5+ years of measurable results across platform scale, performance, delivery speed, and AI-enabled products.',
  },
  {
    path: '/about',
    title: 'About Parag Sharma | Senior Software Engineer in India',
    description:
      'About Parag Sharma: Senior Software Engineer and Technical Lead with experience in hospitality tech, AI talent platforms, legal software, and CRM systems.',
    h1: 'About Parag Sharma',
    summary:
      'Parag Sharma is a hands-on engineering leader based in India. He designs, builds, and scales backend, full-stack, and AI-enabled products while mentoring engineering teams.',
  },
  {
    path: '/experience',
    title: 'Experience | Parag Sharma, Technical Lead & Senior Engineer',
    description:
      'Career history of Parag Sharma across Cendyn, CoffeeMug.ai, ScaleupAlly, and LawRato.com, including team leadership, platform scale, and delivery results.',
    h1: 'Software engineering experience',
    summary:
      'Parag Sharma has led and delivered software at Cendyn, CoffeeMug.ai / TalentMug, ScaleupAlly, and LawRato.com, from production maintenance to architecture and team leadership.',
  },
  {
    path: '/projects',
    title: 'Projects | Platforms, APIs, and AI Products by Parag Sharma',
    description:
      'Selected software projects by Parag Sharma: AI networking platforms, knowledge systems, REST APIs, UAE products, and technical leadership for live systems.',
    h1: 'Selected software projects',
    summary:
      'Explore platforms Parag Sharma has built, scaled, or led, from enterprise knowledge systems to AI-powered products and client integrations.',
  },
  {
    path: '/skills',
    title: 'Skills | PHP, Laravel, React, AWS, and AI Engineering',
    description:
      'Technical skills of Parag Sharma: PHP, Laravel, Node.js, React, Python, microservices, AWS, CI/CD, databases, search, and LLM API integrations.',
    h1: 'Technical skills and expertise',
    summary:
      'Parag Sharma works across backend, full-stack, cloud, and AI engineering, with deep experience in PHP, Laravel, React, system design, and production delivery.',
  },
  {
    path: '/services',
    title: 'Services | Tech Leadership, Laravel, React, and AI',
    description:
      'Engineering services from Parag Sharma: technical leadership, PHP and Laravel development, React full-stack delivery, system design, and AI product features.',
    h1: 'Software engineering services',
    summary:
      'Technical leadership, Laravel and React delivery, API architecture, and practical AI integrations for products that need to scale cleanly.',
  },
  {
    path: '/contact',
    title: 'Contact Parag Sharma | Senior Engineer & Tech Lead',
    description:
      'Contact Parag Sharma to discuss platform architecture, delivery speed, and AI-enabled product work through the contact form.',
    h1: 'Contact Parag Sharma',
    summary:
      'Use the contact form to reach Parag Sharma about architecture, delivery, and AI-enabled product challenges.',
  },
]

export const PROJECT_SEO = {
  'ai-networking-talent-intelligence': {
    title: 'AI Networking & Talent Intelligence | CoffeeMug.ai',
    description:
      'Case study: Parag Sharma led 15+ engineers on AI networking and talent-intelligence platforms serving 800K+ users at CoffeeMug.ai / TalentMug.',
    role: 'Technology Lead / Senior Software Engineer',
    article:
      'As Technology Lead at CoffeeMug.ai / TalentMug, Parag Sharma led a team of more than 15 engineers building AI-powered networking and talent-intelligence products. The platforms had to stay fast while usage grew, records multiplied, and several squads shipped into the same production system.',
    challenge:
      'The product needed reliable networking, search, and talent workflows for a rapidly growing user base. Cross-team release dependencies slowed delivery, and older CodeIgniter components made change riskier as traffic increased.',
    approach:
      'Parag set engineering standards, led delivery across the team, and moved core components toward a microservices architecture. He also focused on search and matchmaking performance so product workflows stayed responsive at scale.',
    articleExtra:
      'The work included scaling systems for 800K+ users and 60M+ records, improving monthly active users from 10K to 80K, and raising weekly 1:1 meetings on the platform from 500 to 4,000.',
  },
  'knowledge-management-platform': {
    title: 'Knowledge Management Platform Architecture | Cendyn',
    description:
      'Case study: Parag Sharma leads architecture and development of a large-scale knowledge management platform used by global hotel brands at Cendyn.',
    role: 'Senior Software Engineer / Team Lead',
    article:
      'At Cendyn, Parag Sharma leads architecture and development of a knowledge management platform trusted by global hotel brands. The system supports international stakeholders and has to remain reliable for day-to-day hospitality operations.',
    challenge:
      'Hotel brands need accurate, usable knowledge workflows across markets. The platform has to stay performant, understandable, and safe to change while product, UX, and engineering teams work with international stakeholders.',
    approach:
      'Parag owns architecture and delivery for the platform, partners with product on navigation and UX decisions, and drives CI/CD, code quality, and mentoring for a team of 5–7 engineers.',
    articleExtra:
      'He reduced average page-load time from 10–15 seconds to 2–4 seconds, cut release time from 5 hours to 30 minutes, and was promoted to Senior Software Engineer in under two years.',
  },
  'matchmaking-search-at-scale': {
    title: 'Matchmaking and Search Performance at Scale | CoffeeMug.ai',
    description:
      'Case study: Parag Sharma optimized search and matchmaking algorithms at CoffeeMug.ai so networking workflows returned sub-second results at scale.',
    role: 'Technology Lead / Senior Software Engineer',
    article:
      'Parag Sharma optimized search and matchmaking algorithms at CoffeeMug.ai so product experiences stayed fast as usage grew. Matching and discovery were core to the networking product, so latency showed up directly in user experience.',
    challenge:
      'As the platform scaled, search and matchmaking had to keep returning relevant results quickly. Slow responses would have reduced meeting activity and weakened the core product loop.',
    approach:
      'The work focused on algorithm performance, response time, and reliable search behavior for a high-traffic networking platform, with production ownership rather than isolated tuning.',
    articleExtra:
      'The result was sub-second response times for search and matchmaking at scale, supporting the broader growth of platform activity.',
  },
  'restful-api-integrations': {
    title: 'RESTful API Integrations for Global Clients | ScaleupAlly',
    description:
      'Case study: Parag Sharma built RESTful APIs and Laravel backends at ScaleupAlly for third-party services and mobile integrations used by global clients.',
    role: 'Senior Software Developer',
    article:
      'At ScaleupAlly, Parag Sharma designed Laravel and PHP backends and built RESTful APIs for third-party services and mobile applications. The work served global clients and required clear contracts between web, mobile, and external systems.',
    challenge:
      'Client products needed dependable integrations across borders, with backend services that could support mobile apps and third-party platforms without fragile one-off glue code.',
    approach:
      'Parag designed Laravel and PHP backends, built REST APIs for integrations, and coordinated directly with cross-border teams. He also introduced Agile practices that improved delivery efficiency.',
    articleExtra:
      'Delivery efficiency improved by approximately 15% after Agile practices were introduced, while API work kept client integrations moving.',
  },
  'legal-services-web-platform': {
    title: 'Legal-Services Web Platform Maintenance | LawRato.com',
    description:
      'Case study: Parag Sharma maintained, debugged, and optimized LawRato.com, a live legal-services platform built with PHP, MySQL, and CodeIgniter.',
    role: 'Software Developer',
    article:
      'At LawRato.com, Parag Sharma maintained production web applications for a legal-services platform. The work was hands-on: debugging live issues, testing changes, and improving performance on a PHP, MySQL, and CodeIgniter codebase.',
    challenge:
      'A live legal-services product needs stable pages, predictable releases, and fast recovery when production issues appear. Design changes also had to land without breaking existing user flows.',
    approach:
      'Parag partnered with design teams on user-friendly interfaces, owned debugging and testing, and improved performance for the live platform.',
    articleExtra:
      'This role built the production discipline that later supported technical leadership on larger platforms.',
  },
  'microservices-rearchitecture': {
    title: 'Microservices Re-architecture at Scale | CoffeeMug.ai',
    description:
      'Case study: Parag Sharma re-architected core CoffeeMug.ai components into microservices so engineering teams could release with fewer shared dependencies.',
    role: 'Technology Lead / Senior Software Engineer',
    article:
      'Parag Sharma re-architected core CoffeeMug.ai components into microservices so teams could ship with fewer release dependencies. The goal was a structure that matched team ownership and reduced the cost of coordinated deploys.',
    challenge:
      'A growing engineering group was sharing tightly coupled components. Releases waited on other teams, and older stack pieces made modernization harder.',
    approach:
      'Parag split core components into services, established code-review standards, and supported migrations from CodeIgniter toward a more modern stack.',
    articleExtra:
      'The re-architecture reduced cross-team release dependencies and gave squads a clearer path to independent delivery.',
  },
  dhanguard: {
    title: 'DhanGuard UAE Business Setup and Banking | Tech Lead',
    description:
      'Case study: Parag Sharma leads technical direction for DhanGuard, a live UAE platform for company formation, banking support, and business operations.',
    role: 'Technical Lead',
    article:
      'Parag Sharma leads technical direction and engineering delivery for DhanGuard, a live UAE platform at dhanguard.com. The product helps founders and operators move from company formation into banking, workspace, accounting, and visa support. DhanGuard began as a banking consultancy and now covers mainland, free-zone, and offshore setup, business bank-account assistance, coworking, bookkeeping, and PRO services. The public site presents the company as ISO 9001:2015 certified and says 8,000+ customers have used the service.',
    challenge:
      'A multi-service business platform has to keep licensing steps, banking eligibility, and client operations aligned. Setup, documents, and follow-up work span several teams. If the technical direction drifts, sales, operations, and delivery start working from different versions of the same client journey, and the live product becomes harder to change safely.',
    approach:
      'Parag sets architecture and delivery priorities for the live product, reviews implementation quality, and keeps engineering work tied to the business journey: entity setup, banking readiness, and ongoing client support. He stays close to the production system, the service catalog, and the handoff between client-facing pages and operational delivery. The role is hands-on technical ownership of a product that already serves real customers.',
    articleExtra:
      'The work is about keeping a production UAE operations platform coherent as services expand. Clear technical direction, maintainable implementation, and predictable releases matter because DhanGuard sits in the middle of licensing, banking, and later compliance work through ComplyUAE.',
  },
  complyuae: {
    title: 'ComplyUAE VAT, License, and Visa Portal | Tech Lead',
    description:
      'Case study: Parag Sharma leads technical direction for ComplyUAE, a DhanGuard AI compliance portal for VAT, licenses, visas, documents, and filings.',
    role: 'Technical Lead',
    article:
      'Parag Sharma leads technical direction and engineering delivery for ComplyUAE, a DhanGuard AI compliance portal at complyuae.ai. The product is positioned as an organized workspace for UAE compliance: VAT returns, trade-license renewals, corporate tax, visa deadlines, documents, and service requests. The public site describes the portal as trusted by 800+ UAE businesses and built to keep each company connected to an account manager instead of running filings through scattered chats.',
    challenge:
      'UAE compliance work is deadline-heavy and document-heavy. Companies need one place for calendars, request status, stored files, and account-manager communication. The portal also has to stay distinct from DhanGuard’s setup and banking journey, while still handing operational work back to the same delivery organization.',
    approach:
      'Parag guides architecture, implementation quality, and release execution for the live portal. He keeps product changes tied to the compliance workflow: entity records, service requests, deadline tracking, document handling, and the operational handoff the delivery team already uses. The focus is a reliable client portal for recurring filings, not a generic marketing site.',
    articleExtra:
      'ComplyUAE is built as an operating layer for UAE compliance after a company is formed. The technical work is about keeping the portal usable as companies, documents, and service categories grow, and keeping it connected to DhanGuard’s wider client operations.',
  },
}

export function getPageSeo(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/'
  const core = CORE_PAGES.find((page) => page.path === clean)
  if (core) return { ...core, type: 'website', index: true }

  const projectMatch = clean.match(/^\/projects\/([^/]+)$/)
  if (projectMatch) {
    const project = PROJECTS.find((item) => item.slug === projectMatch[1])
    const extra = PROJECT_SEO[projectMatch[1]]
    if (project && extra) {
      return {
        path: clean,
        title: extra.title,
        description: extra.description,
        h1: project.title,
        summary: extra.article,
        type: 'article',
        index: true,
      }
    }
  }

  return {
    path: clean,
    title: 'Page not found | Parag Sharma',
    description: 'The requested page was not found on the Parag Sharma portfolio.',
    h1: 'Page not found',
    summary: 'This URL does not match a portfolio page.',
    type: 'website',
    index: false,
    canonical: false,
  }
}

export function getAllSeoRoutes() {
  return [
    ...CORE_PAGES,
    ...PROJECTS.map((project) => {
      const extra = PROJECT_SEO[project.slug]
      return {
        path: `/projects/${project.slug}`,
        title: extra.title,
        description: extra.description,
        h1: project.title,
        summary: extra.article,
        type: 'article',
        index: true,
      }
    }),
  ]
}

export function getBreadcrumbs(page) {
  const crumbs = [{ name: 'Home', path: '/' }]
  if (page.path.startsWith('/projects/') && page.path !== '/projects') {
    crumbs.push({ name: 'Projects', path: '/projects/' })
  }
  if (page.path !== '/') crumbs.push({ name: page.h1, path: page.path })
  return crumbs
}

export function personJsonLd(origin) {
  return {
    '@type': 'Person',
    name: CONTACT.name,
    jobTitle: 'Senior Software Engineer & Technical Lead',
    description:
      'Senior Software Engineer and Technical Lead with 8.5+ years of experience building scalable, AI-enabled platforms.',
    url: absoluteUrl('/', origin),
    image: absoluteUrl('/og-image.png', origin),
    address: { '@type': 'PostalAddress', addressLocality: 'New Delhi', addressCountry: 'IN' },
    worksFor: { '@type': 'Organization', name: 'Cendyn' },
    alumniOf: [
      { '@type': 'EducationalOrganization', name: 'IPS Academy, Indore' },
      { '@type': 'EducationalOrganization', name: 'CCSU' },
    ],
    sameAs: [CONTACT.linkedin],
    knowsAbout: [
      'PHP',
      'Laravel',
      'Node.js',
      'React',
      'Python',
      'Microservices',
      'System Design',
      'AWS',
      'AI-Driven Development',
      'LLM API Integrations',
    ],
  }
}

export function buildJsonLd(page, origin) {
  const url = absoluteUrl(page.path, origin)
  const crumbs = getBreadcrumbs(page)
  const graph = [
    personJsonLd(origin),
    {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: absoluteUrl('/', origin),
    },
    {
      '@type': page.type === 'article' ? 'Article' : 'WebPage',
      name: page.title,
      headline: page.h1,
      description: page.description,
      url,
      author: { '@type': 'Person', name: CONTACT.name },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: absoluteUrl(crumb.path, origin),
      })),
    },
  ]

  const faqs = page.path === '/about' ? ABOUT_FAQS : page.path === '/services' ? SERVICES_FAQS : null
  if (faqs) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    })
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}
