export interface WorkProject {
  name: string
  description?: string
  role: string
  accomplishments: string[]
}

export interface Experience {
  role: string
  company: string
  location?: string
  period: string
  highlights: string[]
  projects?: WorkProject[]
  technologies?: string[]
}

export const experiences: Experience[] = [
  {
    role: 'Full-Stack Web Developer',
    company: 'Simplevia Technologies',
    period: 'Nov 2025 – Present',
    highlights: [
      'Develop, test, and maintain full-stack web applications using Laravel, Vue.js, ASP.NET, and React.',
      'Build and integrate RESTful APIs to support system functionality and data exchange.',
      'Design, manage, and optimize MySQL databases for data integrity and performance.',
      'Deploy, configure, and maintain live production servers, monitor performance, and troubleshoot production issues.',
      'Implement security best practices and keep systems scalable and reliable.',
      'Gather requirements with cross-functional teams, and use GitHub for version control, collaboration, and code reviews.',
    ],
    projects: [
      {
        name: 'City Accounting Information System',
        description: 'An accounting system for a city government and its barangays.',
        role: 'Gathered data and process requirements, created designs, mockups, and technical documents, then developed and implemented the product with Laravel, Vue.js, and MySQL.',
        accomplishments: [
          'Created the barangay accounts module, which gives each barangay its own accounting system and reports.',
          'Built the trust fund module.',
          'Assisted with User Acceptance Testing and fixed bugs in modules that were already running before I joined.',
        ],
      },
      {
        name: 'Financial Information System',
        role: 'Handle full-stack development of the Property, Plant, and Equipment (PPE) module using ASP.NET and React.',
        accomplishments: ["Delivered the PPE module and linked it to the system's other modules."],
      },
    ],
    technologies: ['Laravel', 'Vue.js', 'ASP.NET', 'React', 'MySQL', 'RESTful APIs', 'GitHub'],
  },
  {
    role: 'Data Intelligence Analyst (On-the-Job Training)',
    company: 'Kyros Technologies Philippines',
    period: 'Mar 2025 – May 2025',
    highlights: [
      'Developed and maintained web scraping scripts using Python, Selenium, BeautifulSoup, and Scrapy.',
      'Automated data extraction from websites, APIs, and other online sources.',
      'Designed scalable data ingestion workflows for large datasets.',
      'Cleaned raw data and transformed it into structured JSON for analytics and machine learning.',
      'Stored processed data in SQL and NoSQL databases for efficient retrieval.',
      'Implemented anti-blocking strategies, including proxy rotation and request timing.',
      'Maintained documentation and version control for scraping workflows.',
    ],
    technologies: ['Python', 'Selenium', 'BeautifulSoup', 'Scrapy', 'SQL', 'NoSQL'],
  },
  {
    role: 'Patient Care Coordinator',
    company: 'Allsectech Manila Inc.',
    location: 'Taguig City',
    period: 'Dec 2023 – Sep 2025',
    highlights: [
      'Assisted patients with appointment setup, rescheduling, and cancellations.',
      'Coordinated patient concerns with medical offices to ensure smooth operations.',
      'Delivered timely and accurate resolutions to patient inquiries.',
    ],
  },
  {
    role: 'Sales Advisor',
    company: 'Concentrix',
    location: 'Mandaluyong City',
    period: 'Sep 2021 – Nov 2023',
    highlights: [
      'Assisted customers with billing, technical, and order-related concerns.',
      'Delivered high-quality customer service to ensure client satisfaction.',
    ],
  },
]

export const education = {
  degree: 'Bachelor of Science in Information Technology',
  school: 'Technological Institute of the Philippines (TIP)',
}
