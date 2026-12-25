export const CONTACT = {
  name: 'Parag Sharma',
  email: 'sharma.parag6162@gmail.com',
  phoneDisplay: '+91 84392 84816',
  phoneTel: '+918439284816',
  whatsapp: '918439284816',
  linkedin: 'https://www.linkedin.com/in/paragsharma10',
}

export const NAV_LINKS = [
  { href: '#about', id: 'about', label: 'About' },
  { href: '#experience', id: 'experience', label: 'Experience' },
  { href: '#projects', id: 'projects', label: 'Projects' },
  { href: '#skills', id: 'skills', label: 'Skills' },
  { href: '#education', id: 'education', label: 'Education' },
  { href: '#contact', id: 'contact', label: 'Contact' },
]

export const ROLES = ['Senior Software Engineer', 'Technical Lead', 'AI-Enabled Products']

export const STATS = [
  { count: 8.5, decimals: 1, suffix: '+', label: 'Years of software engineering' },
  { count: 800, decimals: 0, suffix: 'K+', label: 'Users on platforms I scaled' },
  { count: 60, decimals: 0, suffix: 'M+', label: 'Records managed' },
  { count: 15, decimals: 0, suffix: '+', label: 'Engineers led' },
]

export const APPROACH = [
  {
    icon: '🏛️',
    title: 'Architecture first',
    text: 'I design systems that stay maintainable as they grow. I have led architecture for large-scale platforms and re-architected core components into microservices to reduce cross-team release dependencies.',
  },
  {
    icon: '🎯',
    title: 'Ownership end to end',
    text: 'I work with product and international stakeholders to turn business requirements into solid technical solutions, then stay accountable for performance, reliability, and delivery in production.',
  },
  {
    icon: '⚡',
    title: 'AI as a practical multiplier',
    text: 'I use GitHub Copilot, Amazon Q, and ChatGPT in daily development, and I build LLM API integrations and AI-powered product features, with a focus on tools that help teams move faster.',
  },
  {
    icon: '🤝',
    title: 'Growing engineers',
    text: 'I have led teams of 15+ engineers and mentored a team of 5–7 engineers. I set code-review standards and share technical knowledge, so the whole team raises the quality of its work.',
  },
  {
    icon: '🛠️',
    title: 'Quality by default',
    text: 'I set code-review standards and focus on code quality, CI/CD, and deployment pipelines, so releases stay reliable and the codebase stays easy to maintain.',
  },
  {
    icon: '🚀',
    title: 'Delivery that keeps moving',
    text: 'I introduced Agile practices that improved delivery efficiency, and I keep teams focused on shipping working software in small, steady increments.',
  },
]

export const EXPERIENCE = [
  {
    title: 'Senior Software Engineer / Team Lead',
    company: 'Cendyn',
    meta: 'October 2023 – Present · Gurgaon, India',
    bullets: [
      'Lead architecture and development of a large-scale knowledge management platform trusted by global hotel brands.',
      'Partner with product and international stakeholders to turn business requirements into maintainable, well-engineered technical solutions.',
      'Improve platform navigation and user experience through user research and data-informed decisions.',
      'Own performance, scalability, and reliability for mission-critical systems serving international clients.',
      'Drive engineering practices across code quality, CI/CD, and deployment pipelines.',
      'Mentor a team of 5–7 engineers on code quality and technical delivery.',
      'Recognized for technical ownership and delivery, with promotion to Senior Software Engineer in under two years.',
    ],
  },
  {
    title: 'Technology Lead / Senior Software Engineer',
    company: 'CoffeeMug.ai / TalentMug',
    meta: 'June 2021 – August 2023 · New Delhi, India',
    highlight: {
      strong: 'Helped grow monthly active users from 10K to 80K',
      rest: ' and weekly 1:1 meetings on the platform from 500 to 4,000.',
    },
    bullets: [
      'Led a team of 15+ engineers building AI-powered networking and talent-intelligence platforms.',
      'Scaled systems to support 800K+ users and 60M+ records.',
      'Optimized search and matchmaking algorithms to achieve sub-second response times at scale.',
      'Re-architected core components into microservices, reducing cross-team release dependencies.',
      'Established code-review standards and led CodeIgniter-to-modern-stack migrations.',
    ],
  },
  {
    title: 'Senior Software Developer',
    company: 'ScaleupAlly',
    meta: 'July 2020 – July 2021 · Noida, India',
    bullets: [
      'Introduced Agile practices that improved delivery efficiency by approximately 15%.',
      'Coordinated directly with cross-border teams to deliver client requirements.',
      'Designed backend systems in Laravel and PHP for global clients.',
      'Built RESTful APIs for third-party services and mobile application integrations.',
    ],
  },
  {
    title: 'Software Developer',
    company: 'LawRato.com',
    meta: 'May 2018 – July 2020 · New Delhi, India',
    bullets: [
      'Partnered with design teams to deliver user-friendly application interfaces.',
      'Maintained web applications built with PHP, MySQL, and CodeIgniter.',
      'Owned debugging, testing, and performance optimization for a live legal-services platform.',
    ],
  },
]

export const SKILLS = [
  {
    title: 'LANGUAGES & FRAMEWORKS',
    items: ['PHP', 'Laravel', 'Python', 'JavaScript', 'TypeScript', 'React', 'Node.js', 'Angular', 'React Native', 'CodeIgniter', 'CakePHP', 'HTML', 'CSS'],
  },
  {
    title: 'APIS & ARCHITECTURE',
    items: ['REST APIs', 'Microservices', 'System Design', 'Message Queues', 'Third-Party Integrations', 'Payment Gateways (Stripe)', 'Solution Architecture'],
  },
  {
    title: 'AI & AUTOMATION',
    items: ['AI-Driven Development', 'GitHub Copilot', 'Amazon Q', 'ChatGPT', 'Kiro', 'Cursor', 'Antigravity', 'LLM API Integrations', 'AI Agent Development', 'AI-Powered Product Features'],
  },
  {
    title: 'DATABASES & SEARCH',
    items: ['MySQL', 'MariaDB', 'MongoDB', 'SQLite', 'Redis', 'Elasticsearch (ELK)'],
  },
  {
    title: 'CLOUD & DEVOPS',
    items: ['AWS (EC2, RDS, S3, ALB)', 'Docker', 'Kubernetes', 'Jenkins', 'CI/CD', 'Linux (Ubuntu)', 'Nginx'],
  },
  {
    title: 'CRM & PLATFORMS',
    items: ['Bitrix24 CRM', 'CRM Workflows and Integrations', 'Multi-Tenant Platforms', 'Knowledge Management Systems'],
  },
  {
    title: 'TOOLS & PRACTICES',
    items: ['Git', 'GitHub', 'Bitbucket', 'Postman', 'PHPUnit', 'Confluence', 'Agile (Scrum)', 'Technical Leadership', 'Code Reviews', 'Mentoring'],
  },
]

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'platform', label: 'Platforms' },
  { id: 'ai', label: 'AI' },
  { id: 'integration', label: 'Integrations' },
]

export const PROJECTS = [
  {
    cats: ['platform', 'ai'],
    cover: 'c1',
    icon: '⚙️',
    tag: 'AI-Powered Platform · Team Lead',
    title: 'AI-Powered Networking & Talent Intelligence',
    company: 'CoffeeMug.ai / TalentMug',
    summary: 'Led a team of 15+ engineers building AI-powered networking and talent-intelligence platforms.',
    highlights: [
      'Scaled systems to support 800K+ users and 60M+ records.',
      'Helped grow monthly active users from 10K to 80K.',
      'Re-architected core components into microservices.',
    ],
    stack: ['PHP', 'Microservices', 'AI-Powered Features'],
  },
  {
    cats: ['platform'],
    cover: 'c2',
    icon: '📚',
    tag: 'Platform · Architecture',
    title: 'Knowledge Management Platform',
    company: 'Cendyn',
    summary: 'Lead architecture and development of a large-scale knowledge management platform trusted by global hotel brands.',
    highlights: [
      'Own performance, scalability, and reliability for mission-critical systems serving international clients.',
      'Partner with product and international stakeholders to turn business requirements into technical solutions.',
      'Drive CI/CD and deployment pipeline practices across the engineering team.',
    ],
    stack: ['Laravel', 'CI/CD', 'AWS'],
  },
  {
    cats: ['ai'],
    cover: 'c3',
    icon: '✨',
    tag: 'AI · Product Features',
    title: 'Matchmaking & Search at Scale',
    company: 'CoffeeMug.ai',
    summary: 'Optimized search and matchmaking algorithms to achieve sub-second response times at scale.',
    highlights: ['Delivered sub-second response times for search and matchmaking at scale.'],
    stack: ['Algorithms', 'Performance', 'Search'],
  },
  {
    cats: ['integration', 'platform'],
    cover: 'c4',
    icon: '🔗',
    tag: 'Integrations · APIs',
    title: 'RESTful API Integrations',
    company: 'ScaleupAlly',
    summary: 'Built RESTful APIs for third-party services and mobile application integrations for global clients.',
    highlights: [
      'Designed backend systems in Laravel and PHP for global clients.',
      'Coordinated directly with cross-border teams to deliver client requirements.',
    ],
    stack: ['REST APIs', 'Laravel', 'PHP'],
  },
  {
    cats: ['platform'],
    cover: 'c5',
    icon: '⚖️',
    tag: 'Platform · Maintenance',
    title: 'Legal-Services Web Platform',
    company: 'LawRato.com',
    summary: 'Maintained web applications and handled debugging, testing, and performance optimization for a live legal-services platform.',
    highlights: [
      'Partnered with design teams to deliver user-friendly application interfaces.',
      'Owned debugging, testing, and performance optimization in production.',
    ],
    stack: ['PHP', 'MySQL', 'CodeIgniter'],
  },
  {
    cats: ['ai', 'platform'],
    cover: 'c6',
    icon: '🤖',
    tag: 'Architecture · System Design',
    title: 'Microservices Re-architecture',
    company: 'CoffeeMug.ai',
    summary: 'Re-architected core components into microservices, reducing cross-team release dependencies.',
    highlights: ['Established code-review standards and led CodeIgniter-to-modern-stack migrations.'],
    stack: ['Microservices', 'System Design'],
  },
  {
    cats: ['platform'],
    cover: 'c7',
    icon: '🌐',
    tag: 'Platform · Tech Lead',
    title: 'DhanGuard',
    company: 'dhanguard.com',
    companyUrl: 'https://dhanguard.com',
    summary: 'Leading the technical direction and engineering delivery for this product.',
    highlights: [],
    stack: ['Tech Lead'],
  },
  {
    cats: ['platform'],
    cover: 'c8',
    icon: '✅',
    tag: 'Platform · Tech Lead',
    title: 'ComplyUAE',
    company: 'complyuae.ai',
    companyUrl: 'https://complyuae.ai',
    summary: 'Leading the technical direction and engineering delivery for this product.',
    highlights: [],
    stack: ['Tech Lead'],
  },
]

export const TESTIMONIALS = [
  {
    name: 'Dipti Mundhra',
    role: 'Product & Marketing Lead @ CaseCoach · Ex-Uber, CoffeeMug · LinkedIn Recommendation',
    quote:
      'I have worked with Parag for almost two years. Parag has been one of the best engineers I have worked with. He managed his team very well to unlock their full potential. The energy he carries along with him motivates the team to go above & beyond and execute the best version of the products. He has always been available & ready to take up new challenges. We have built multiple products from scratch. The highlight - Parag takes full ownership of not just the engineering effort but also the business impact the products create.',
  },
  {
    name: 'GRB Rupesh',
    role: 'Program Management | Strategy | Growth | GTM · LinkedIn Recommendation',
    quote:
      "I highly recommend Parag for his exceptional contributions to our community team. He has an innate ability to swiftly tackle any challenges that the team encounters by consistently delivering efficient solutions. Parag's adeptness at collaborating across teams is truly impressive, and he possesses a keen sense of prioritization. His knack for developing time-saving features is outstanding and has significantly enhanced our workflow. In short, Parag is an invaluable asset, consistently ensuring company operates at its best.",
  },
  {
    name: 'Vikram Singh',
    role: 'Software Engineer @ Lawcloud | Generative AI & MCP Servers | RAG & Vector Search · LinkedIn Recommendation',
    quote:
      "I am thrilled to recommend Parag Sharma for his outstanding expertise in web development.\n\nParag's proficiency in crafting efficient and visually appealing web applications using PHP CodeIgniter is truly impressive. His mastery over frontend technologies, including HTML, CSS, and JavaScript, allows him to create seamless and user-friendly interfaces that enhance user experiences.\n\nHaving worked closely with Parag, I can attest to his strong problem-solving abilities and dedication to delivering projects promptly. His attention to detail, combined with excellent communication skills, makes him an asset when collaborating with teams and clients.\n\nWhat sets Parag apart is not just his technical prowess, but his continuous enthusiasm for learning and adapting to new challenges. His proficiency in Laravel, a versatile PHP framework, showcases his versatility and commitment to staying updated with industry trends.\n\nParag Sharma's dedication, technical skills, and collaborative spirit make him an excellent choice for any web development project. I am confident he will continue to contribute significantly and excel in his future endeavors.",
  },
  {
    name: 'Bhavika Sharma',
    role: 'Tech Executive Search | Leadership Hiring Across CTO, CIO & CDO Functions · LinkedIn Recommendation',
    quote: 'Parag is a hands on technology lead with exposure to build & lead high functional teams.',
  },
  {
    name: 'Simran Kaur',
    role: 'Data Engineer at Baretz+Brunelle · LinkedIn Recommendation',
    quote:
      "During my time at Coffeemug, Parag was an outstanding tech lead, mentor, and friend. His deep understanding of OOPs concepts, full stack development, and the broader tech landscape was truly impressive. Parag consistently went above and beyond to provide assistance, even on short notice. His guidance and support not only accelerated my understanding but also greatly contributed to the team's success.",
  },
  {
    name: 'Madhavi Singh',
    role: 'Product | Growth | Engagement | Community · LinkedIn Recommendation',
    quote:
      "Parag is a tech wizard with a good understanding of business dynamics. His hardworking nature and willingness to help others are truly commendable! What sets him apart is his ability to seamlessly balance his role as a friend and mentor. A genuinely exceptional leader, who always gives his best!",
  },
  {
    name: 'Tushar Seth',
    role: 'Senior Associate Engineer | AWS Bedrock | Gen AI | React JS | Node JS · LinkedIn Recommendation',
    quote:
      'I had the pleasure of working closely with Parag Sharma on a challenging project. Their dedication and problem-solving skills were impressive. They consistently delivered high-quality results and showed great teamwork. Their positive attitude and willingness to go the extra mile made them a valuable asset to our team. I highly recommend Parag sharma for any role that requires strong collaboration and a commitment to excellence.',
  },
  {
    name: 'Ankit Rawat',
    role: 'Tech Lead | Mobile Applications | Android | iOS · LinkedIn Recommendation',
    quote:
      'Parag is an amazing professional, who brings all of the skills and expertise in programming. It was indeed a great pleasure working with Parag for two years at LawRato. He is open, helpful, and very professional. It\'s a pleasure and an honor to recommend Parag to anyone who wants to hire him.',
  },
  {
    name: 'Harshit Khanna',
    role: 'Contracts Manager · LinkedIn Recommendation',
    quote:
      'Had a great time working with Parag. He is one of the best IT Associates that I have worked with so far. He is dedicated to his work and is a perfectionist in terms of completion. He is creative and a problem solver, and always delivers more than expected.',
  },
]

export const EDUCATION = [
  { degree: 'Master of Computer Applications (MCA)', school: 'IPS Academy, Indore', years: '2015 – 2017' },
  { degree: 'Bachelor of Computer Applications (BCA)', school: 'CCSU', years: '2011 – 2014' },
]
