import {
  findLegacyPage,
  firstContentImage,
  legacyTechnologyPages,
  legacyPublicAssets,
  pageLabel,
  pageSummary
} from "./legacyContent";
import { servicesCatalog, solutionsCatalog } from "./catalog";

const home = findLegacyPage("/");
const about = findLegacyPage("/about-us");
const faqPage = findLegacyPage("/faq");
const clientsPage = findLegacyPage("/clients");

function paragraph(page, index = 0, fallback = "") {
  return page?.paragraphs?.[index] || fallback;
}

function heading(page, matcher, fallback = "") {
  return page?.headings?.find((item) => matcher.test(item)) || fallback;
}

function cardFromCatalog(item) {
  return {
    title: item.label,
    description: item.summary,
    href: item.slug,
    category: item.eyebrow,
    image: item.image,
    alt: item.imageAlt || item.label
  };
}

function pageCategory(page, fallback = "Technology") {
  const keyword = page?.keywords?.split(",")?.map((item) => item.trim()).find(Boolean);
  if (keyword) return keyword;
  const source = page?.source || "";
  if (source && !source.startsWith("live:")) return source;
  return fallback;
}

const legacyAssetBytes = new Map(legacyPublicAssets.map((asset) => [asset.src, asset.bytes || 0]));

function bestContentImage(page) {
  const candidates = (page?.images || [])
    .map((image) => ({ ...image, bytes: legacyAssetBytes.get(image.src) || 0 }))
    .filter((image) => {
      const src = image.src.toLowerCase();
      const file = src.split("?")[0].split("/").pop() || "";
      return /\.(png|jpe?g|webp|gif)$/i.test(src) &&
        !file.includes("logo") &&
        !file.includes("iso") &&
        !file.includes("favicon") &&
        !file.includes("pattern") &&
        !file.includes("anim-icon") &&
        !src.includes("/icons/") &&
        !src.includes("/clients/") &&
        !src.includes("/identity/") &&
        !src.includes("/qrcode/") &&
        !src.includes("websafety") &&
        !src.includes("admcc") &&
        !src.includes("icv-identity");
    })
    .sort((a, b) => b.bytes - a.bytes);

  return candidates[0] || firstContentImage(page);
}

function cardFromPage(route, fallbackIndex = 0) {
  const page = findLegacyPage(route) || legacyTechnologyPages[fallbackIndex];
  const image = bestContentImage(page);
  return {
    title: pageLabel(page, route),
    excerpt: pageSummary(page),
    image: image?.src || "/legacy/images/resource/technology-Update_01.jpg",
    alt: image?.alt || pageLabel(page, route),
    href: route,
    category: pageCategory(page)
  };
}

export const navigation = [
  { label: "Home", href: "/" },
  {
    label: "Our Company",
    href: "/about-us",
    items: [
      { label: "Our Clients", href: "/clients" },
      { label: "Job Openings", href: "/job-openings" },
      { label: "Frequently Asked Questions", href: "/faq" },
      { label: "Become a Partner", href: "/become-a-partner" },
      { label: "Quality Policy", href: "/quality-policy" },
      { label: "Privacy Policy", href: "/privacy-statement" }
    ]
  },
  {
    label: "Our Services",
    href: "/our-services",
    items: servicesCatalog.slice(0, 12).map((item) => ({ label: item.label, href: item.slug }))
  },
  {
    label: "Our Solutions",
    href: "/our-solutions",
    items: solutionsCatalog.slice(0, 13).map((item) => ({ label: item.label, href: item.slug }))
  },
  { label: "Technology Updates", href: "/technology-updates" }
];

export const hero = {
  eyebrow: heading(home, /AI Solutions/i, home?.h1 || ""),
  h1: heading(home, /Leading IT Software/i, home?.title || ""),
  h2: heading(home, /Smart Decision/i, ""),
  body: home?.description || paragraph(home, 0),
  bodySecondary: paragraph(home, 10, paragraph(home, 1)),
  ctas: [
    { label: "Contact Us", href: "/contact-us", variant: "primary" },
    { label: "AI More", href: "https://safeye.ai/", variant: "secondary", external: true },
    { label: "SharePoint", href: "/service/SharePoint-Solutions-Partner", variant: "secondary" },
    { label: "IT Outsourcing", href: "/service/it-outsourcing", variant: "secondary" }
  ]
};

export const heroIllustration =
  firstContentImage(home)?.src || "/legacy/images/resource/illustration-20.png";

export const services = servicesCatalog.slice(0, 6).map(cardFromCatalog);

export const proofPoints = (home?.paragraphs || []).slice(1, 10);

export const mccOverview = {
  heading: heading(home, /MCC Approved/i, "MCC Approved IT Solutions Company in the UAE"),
  subheading: heading(home, /Stand Alone/i, ""),
  kicker: "Best IT Solutions Company in the UAE",
  paragraphs: (home?.paragraphs || []).filter((item) => /MCC|CCTV|security|surveillance/i.test(item)).slice(0, 3)
};

export const workflowLinks = [
  cardFromPage("/what-to-consider-when-moving-to-cloud", 0),
  cardFromPage("/strategy-trends-marketing-plan", 1),
  cardFromPage("/seo-expertise-tips", 2)
].map((item) => ({ title: item.title, href: item.href, image: item.image, alt: item.alt }));

export const newsItems = [
  cardFromPage("/who-provides-managed-sharepoint-services-in-texas", 3),
  cardFromPage("/service/CCTV-security-solutions-abudhabi-uae", 4),
  cardFromPage("/service/intelligent-automation-workflow", 5),
  cardFromPage("/mobile-app-development-companies-in-uae", 6)
].map((item) => ({ title: item.title, href: item.href, image: item.image, alt: item.alt }));

export const footerLinks = {
  quickLinks: navigation[1].items,
  services: servicesCatalog.map((item) => ({ label: item.label, href: item.slug })),
  solutions: solutionsCatalog.map((item) => ({ label: item.label, href: item.slug }))
};

export const contact = {
  regions: "UAE | US | UK | INDIA",
  phoneLabel: "(+971)25468880",
  phoneHref: "tel:+97125468880",
  whatsappHref: "https://wa.me/97125468880",
  email: "sales@effortz.com",
  emailHref: "mailto:sales@effortz.com",
  careersEmail: "hr@effortz.com",
  careersEmailHref: "mailto:hr@effortz.com",
  address: "Efforts Solutions IT LLC PO Box 63479, M12, Burooj Tower, Al Khalidhiya, Abu Dhabi, UAE",
  offices: {
    uae: "Efforts Solutions IT LLC PO Box 63479, M12, Burooj Tower, Al Khalidhiya, Abu Dhabi, UAE",
    us: "Efforts Solutions IT LLC 110 N Akard Street #1010, Dallas, TX 75201, United States",
    uk: "M2N Trio Limited 207, Temple Way, Oldbury, B69 3LT, West Midlands, United Kingdom",
    india: "Efforts Solutions Pvt Ltd 85, Padmini complex, 2nd floor, 1st main road, Gandhi Nagar, Adyar, Chennai 600020"
  }
};

export const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/effortssolutions/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/effortz" },
  { label: "Instagram", href: "https://instagram.com/effortssolutions" },
  { label: "X", href: "https://x.com/effortz" },
  { label: "YouTube", href: "https://www.youtube.com/@effortssolutions" }
];

export const certifications = [
  { standard: "ISO", code: "9001:2015", label: "Quality Management" },
  { standard: "ISO", code: "27001:2022", label: "Information Security" },
  { standard: "ISO", code: "45001:2018", label: "Occupational Health & Safety" },
  { standard: "ADMCC", code: "MCC", label: "Approved IT solutions company in the UAE" },
  { standard: "ICV", code: "Approved", label: "In-country value identity listed on Effortz.com" }
];

export const marqueeItems = [
  ...servicesCatalog.slice(0, 5).map((item) => item.label),
  ...solutionsCatalog.slice(0, 6).map((item) => item.label)
];

export const capabilities = [
  ...servicesCatalog.slice(0, 12).map((item) => item.label),
  ...solutionsCatalog.slice(0, 12).map((item) => item.label)
];

export const heroStack = ["AI", "ERP", "ECM", "BPM", "OCR", "RPA"];

export const consolePillars = [
  { code: "01", label: "Sense", value: "actionable insights", hint: "AI · ML · IoT" },
  { code: "02", label: "Automate", value: "data-intensive workflow", hint: "ECM · RPA · BPM" },
  { code: "03", label: "Support", value: "24/7 UAE IT services", hint: "Onsite · Remote" }
];

export const aboutContent = {
  eyebrow: "About Efforts Solutions IT",
  heading: heading(about, /Who We Are/i, about?.title || ""),
  intro: about?.description || paragraph(about, 0),
  long: paragraph(about, 1, paragraph(about, 0)),
  values: [
    {
      title: about?.headings?.[1] || "360 Services on Digital Solutions",
      body: paragraph(about, 0)
    },
    {
      title: about?.headings?.[2] || "Who We Are – Trusted IT Solutions Company in UAE",
      body: "Efforts Solutions founded in 2009 with headquarters in Abu Dhabi and it is an established IT Technology and Solutions provider company."
    },
    {
      title: about?.headings?.[4] || "Our Expertise",
      body: "ANYTHING ON IT | SECURITY | AI | IOT | Maintenance Support and Development Solutions & Services of any complexity to clients worldwide."
    },
    {
      title: about?.headings?.[5] || "Our Strength",
      body: "With over a decade of experience, Effortz is backed by a strong team of qualified experts, ensuring excellence in every solution we offer."
    }
  ].filter((item) => item.body)
};

function legacyFaqAnswer(question) {
  const source = faqPage?.paragraphs?.find((item) => item.startsWith(question)) || "";
  return source.replace(question, "").trim() || source;
}

export const faqList = [
  {
    category: "Email Related Queries",
    q: "Email Configuration steps in Microsoft Outlook",
    a: legacyFaqAnswer("Email Configuration steps in Microsoft Outlook")
  },
  {
    category: "Email Related Queries",
    q: "Email Set Up on iOS Devices",
    a: legacyFaqAnswer("Email Set Up on iOS Devices")
  },
  {
    category: "Email Related Queries",
    q: "Email Set Up on Android Devices",
    a: legacyFaqAnswer("Email Set Up on Android Devices")
  },
  {
    category: "Email Related Queries",
    q: "How to access web mail through GMAIL.COM?",
    a: legacyFaqAnswer("How to access web mail through GMAIL.COM?")
  },
  {
    category: "Email Related Queries",
    q: "How to access web mail through OUTLOOK.COM?",
    a: legacyFaqAnswer("How to access web mail through OUTLOOK.COM?")
  },
  {
    category: "Email Related Queries",
    q: "To Fix “503 valid RCPT command must precede DATA” Error",
    a: legacyFaqAnswer("To Fix “503 valid RCPT command must precede DATA” Error")
  },
  {
    category: "Website Related Queries",
    q: "Who is the owner for my website?",
    a: legacyFaqAnswer("Who is the owner for my website?")
  },
  {
    category: "Website Related Queries",
    q: "Can I edit my own website?",
    a: legacyFaqAnswer("Can I edit my own website?")
  },
  {
    category: "Website Related Queries",
    q: "Is my website upgradable?",
    a: legacyFaqAnswer("Is my website upgradable?")
  },
  {
    category: "Mobile Application Testing",
    q: "Test your iPhone Application using UDID number",
    a: legacyFaqAnswer("Test your iPhone Application using UDID number")
  }
].filter((item) => item.a);

export const jobOpenings = [
  {
    title: "Blue prism RPA Developer",
    location: "Abu Dhabi, United Arab Emirates",
    type: "Contract / Permanent",
    intro: "As an RPA Developer, you will assist in the design and be the responsible of the implementation of the Automated processes for our clients.",
    summary: "Main Responsibilities:",
    responsibilities: [
      "Understand the business needs of the client and convert them into automated process, supporting both to the functional and the technical part of the requirements",
      "Designing automated process solutions in accordance with the standard RPA design principles and conventions",
      "Configuring new automated processes and objects using core workflow principles that are efficient, well structured, maintainable and easy to understand",
      "Create web forms that act as enablers to the RPA workflow",
      "Support issue resolution that arise in day to day running of RPA processes and provide timely responses and solutions as required.",
      "Creation of access control interfaces via the Application Modeler, within Object Studio.",
      "Development of business logic within code-stages in languages within the .NET family",
      "Input into solution integration design using Web Services / RESTFUL API access",
      "Conducting component testing on the solution",
      "Supporting existing processes and implementing change requirements as part of a structured change control process",
      "Problem solving issues that arise in day to day running of automated processes and providing timely responses and solutions as required",
      "Working within project planning constraints, communicating any identified project risks and issues to the delivery/project manager accordingly and providing inputs to the change control process",
      "Creating and documenting test procedures and scenarios for the pre-UAT & UAT phases",
      "Supporting the Operational Teams during the UAT and rollout phases",
      "A Bachelor's degree in Engineering, preferably Computer Science or Information Technology",
      "Must have hands-on experience on .Net technology",
      "2+ years of RPA experience with Blue prism",
      "Knowledge of RPA Concept & Automation Processes",
      "Experience of working within an agile, continuous integration environment",
      "Ability to understand the business process and create process flow diagrams.",
      "Good understanding of Process Design documents, technical design documents within the automation space"
    ],
    applyText: "Email resume and cover letter to hr@effortz.com",
    email: "hr@effortz.com"
  },
  {
    title: "Systems Analyst أنظمة محلل",
    location: "Abu Dhabi, United Arab Emirates",
    type: "Contract / Permanent",
    intro: "Experience and job duties:",
    summary: "Submit your application if you are interested and exposure on below topics:",
    responsibilities: [
      "The employee must have 5 years work experience and submit documents proving that.",
      "Languages: Fluency in Arabic and English reading and writing",
      "The employee must have a certificate: management information systems (MIS) and computer science or equivalent certificate",
      "The employee should have a skill (process modeling and automation).",
      "Solid experience in Tableau Dynamic reporting system",
      "Python or R is a must",
      "Have a solid experience in creating, scheduling and monitoring of ETL/ELT jobs",
      "Meeting with the concerned departments and conducting field visits to collect requirements, analyze them, and develop the best technical solutions.",
      "Studying and determining the needs of technical programs and systems that serve the internal and external work of the Ministry, and working on designing or providing them.",
      "Analyzing and understanding users’ needs in order to develop and set technical specifications for the new system.",
      "Writing workflow data to clarify the steps that the program should follow",
      "Determine the inputs and outputs of the systems and prepare the project and systems requirements file.",
      "Providing business and systems requirements documents (SRS and BRD)",
      "Follow the procedures of ISO 27001 and 20000.",
      "Analyzing information and data from different systems and studying areas of improvement by adopting the best technologies and solutions.",
      "Analyzing the standards of the Telecommunications Regulatory Authority and the Prime Minister’s Office with regard to the electronic and smart services system and its related systems and applications, keeping abreast of updates in standards and developing solutions and proposals according to best practices.",
      "Analyze the needs of government enablers indicators and develop the best solutions to achieve them according to best practices",
      "Preparing reports related to the results of auditing information technology systems and submitting them to the line manager.",
      "Assessment of information security to ensure that the information in the database and the system is confidential and can only be accessed by authorized persons and that procedures related to this are applied",
      "Studying the current systems used in the ministry and analyzing areas for improvement thereon.",
      "Studying current procedures and analyzing areas for improvement.",
      "Analyzing and improving Tableau dynamic reporting system requirements.",
      "Documentation of data or instructions written according to established principles and standards (Documentation).",
      "Follow up the progress of projects according to the work plans set and ensure the completion of projects on time and with the best quality",
      "Preparing the risk matrix related to the Ministry’s systems.",
      "The employee must bear the pressures and challenges of work.",
      "Carrying out any other tasks assigned to him by the line manager"
    ],
    applyText: "Email resume and cover letter to hr@effortz.com",
    email: "hr@effortz.com"
  },
  {
    title: "Programmers مبر",
    location: "Abu Dhabi, United Arab Emirates",
    type: "Contract / Permanent",
    intro: "Experience and job duties:",
    summary: "Submit your application if you are interested and exposure on below topics:",
    responsibilities: [
      "The employee must have 5 years work experience and submit documents proving that.",
      "The programmer should have experience in the following technologies:",
      ".Net ،Sql server ،MVC ،Python ،SharePoint",
      "Microsoft technologies",
      "K2 workflow engine",
      "Tableau Dynamic reporting system",
      "Integrations with other system through different technologies",
      "Web services technologies (Soap API, Rest API, Web API etc.)",
      "HTML, HTML5, CSS, CSS3, Responsive",
      "Wamp, Xamp, Apache, IIS",
      "XML, JSON, Angular JS, WPF, WCF",
      ".Net/.Net Core and Solid understanding of OO principles.",
      "Experience in ASP.NET MVC, ASP.NET Core Web API and RESTful API techniques",
      "Angular and Typescript is must",
      "Entity Framework, LINQ.",
      "knowledge of database (SQL Server) design and TSQL including query optimization",
      "Experience designing and building api based service oriented or Microservices architectures.",
      "Solid experience with Git.",
      "Solid understanding of and experience with multi-threading and asynchronous programming.",
      "Software Craftsmanship (Clean code, SOLID, etc.)",
      "Implementing projects according to established work plans and ensuring the completion of projects on time and with the best quality.",
      "Solve the problems that users face in dealing with the systems and provide them with the necessary support.",
      "Implementation of systems programming processes related to work procedures and documents to match the established standards.",
      "Conducting the necessary trial operations on the systems and improvements that are being developed.",
      "Updating the database used in the entity in line with work developments.",
      "Updating systems and software in line with updates in browsers and smart phone devices in the entity in line with work developments.",
      "Connecting with various systems, whether internal or external, using the above-mentioned technologies as needed.",
      "Maintaining and updating all the Ministry's software and systems and providing support for their modernization and development.",
      "Protecting the applied software, databases and devices, and ensuring their compliance with the entity's needs.",
      "Carry out any other tasks assigned to him by the direct manager.",
      "The employee must bear the pressures and challenges of work."
    ],
    applyText: "Email resume and cover letter to hr@effortz.com",
    email: "hr@effortz.com"
  },
  {
    title: "Quality Control ر اقب جودة",
    location: "Abu Dhabi, United Arab Emirates",
    type: "Contract / Permanent",
    intro: "Experience and job duties:",
    summary: "Submit your application if you are interested and exposure on below topics:",
    responsibilities: [
      "The candidates must have 5 years work experience and submit documents proving that.",
      "Responsible for QA planning of the scheduled releases.",
      "Proven work experience in software development",
      "Proven work experience in software quality assurance",
      "Strong knowledge of software QA methodologies, tools and processes",
      "Experience in writing clear, concise and comprehensive test plans and test cases",
      "Hands-on experience with both white box and black box testing",
      "Hands-on experience with automated testing tools",
      "Solid knowledge of SQL and scripting",
      "Experience working in an Agile/Scrum development process",
      "Experience with performance and/or security testing is a plus",
      "BS/MS degree in Computer Science, Engineering or a related subject",
      "Carrying out any other tasks assigned to him by the line manager.",
      "The employee must bear the pressures and challenges of work."
    ],
    applyText: "Email resume and cover letter to hr@effortz.com",
    email: "hr@effortz.com"
  },
  {
    title: "Business Intelligence (BI) Developer مطورذكاءاألعمال",
    location: "Abu Dhabi, United Arab Emirates",
    type: "Contract / Permanent",
    intro: "Experience and job duties:",
    summary: "Submit your application if you are interested and exposure on below topics:",
    responsibilities: [
      "The candidates must have 2 years work experience and submit documents proving that",
      "The candidates should have experience in the following technologies:",
      "BI Tools (Tableau, Power BI ,…)",
      "DB/DBA (Sql Server, Oracle,…)",
      "TEL tools (SSIS,…)",
      "Programming language (R,C#,Python,..)",
      "Design business analysis and data recording systems for use throughout the department",
      "Maintain databases and perform updates as necessary to ensure accuracy",
      "Regularly examine data reports to locate and resolve mistakes throughout",
      "Accuratelyanalyze and collect data for various types of business reports",
      "Create business reports that provide insight into key data points",
      "Communicate the results of data analysis in written and verbal form to managers",
      "Support various departments, in reaching theirgoals through analysis",
      "Monitor data to identify changes in business trends.",
      "Demonstrated ability to manage time and prioritize projects to meet deadlines",
      "Ability to use SQL / NoSQL DBs and Microsoft Excel to create pivot tables, graphs and charts",
      "Identify, analyze, and interpret trends or patterns in complex data sets",
      "Filter and “clean” data by reviewing all reports for the following systems but not limited (eservices, ServiceDesk, Qmatic reports…) and performance indicators to locate and correct code problems",
      "Carrying out any other tasks assigned to him by the line manager",
      "The employee must bear the pressures and challenges of work."
    ],
    applyText: "Email resume and cover letter to hr@effortz.com",
    email: "hr@effortz.com"
  },
  {
    title: "API Developer (for Chennai - India region)",
    location: "Chennai, India",
    type: "Contract / Permanent",
    intro: "The ideal candidate will be responsible to designs, modifies, optimizes & manages API Gateway including deploying for scalability, refactoring policies for performance & migration, integrate with a data store & backend – system",
    summary: "Responsibilities:",
    responsibilities: [
      "Expertise in Java, Microservices, API Management etc.",
      "Expertise on REST, Web Services, JSON, SOAP, XML",
      "Good to have knowledge on Middleware",
      "Experience in Installation and configuration of various API product features and capabilities",
      "Detect and troubleshoot software issues",
      "Write clear quality code for software and applications and perform test reviews Develop, implement, and test APIs",
      "Provide input on software development projects",
      "Comfort using programming languages and relational databases",
      "Strong debugging and troubleshooting skills",
      "2+ years' of development experience"
    ],
    applyText: "Email resume and cover letter to hr@effortz.com",
    email: "hr@effortz.com"
  },
  {
    title: "Full Stack Developer - .Net / AngularJS/ JavaScript (for Chennai – India region)",
    location: "Chennai, India",
    type: "Contract / Permanent",
    intro: "Job Description :",
    summary: "Responsibilities:",
    responsibilities: [
      "Expertise in C# and ASP.NET MVCASP.NET Core",
      "Strong in HTML 5, jQuery and CSS",
      "Good understanding of API Service base programming",
      "Good understanding about business requirements and analyse with industry standards.",
      "Design, plan and develop solutions based on industry requirements.",
      "At least 1yrs of experience in Angular 6 and above",
      "Good amount of experience in Angular 1112",
      "Should be good in HTML, CSS and Bootstrap",
      "Experience with integrating APIs in angular",
      "Good to have experience with implementing charts in Angular",
      "Good communication",
      "Should be able to handle work independently",
      "bootstrap",
      "html",
      "css",
      "jquery",
      "angular",
      "Asp.net",
      "html5",
      "c#",
      ".net"
    ],
    applyText: "Email resume and cover letter to hr@effortz.com",
    email: "hr@effortz.com"
  },
  {
    title: ".Net Web Developer (for Chennai – India region)",
    location: "Chennai, India",
    type: "Contract / Permanent",
    intro: "Efforts Solutions IT is looking for an Immediate need for WEB DEVELOPER with ASP.NET experience seeking competitive compensation. Being highly motivated, very creative and truly passionate are keys to success in this dynamic organization. This is a challenging role involving tight deadlines and producing work of high standard with a huge emphasis being placed on attention to detail. This is a great opportunity for someone who is looking for a fast paced environment which is varied and challenging and also offers career progression for those with the right potential",
    summary: "Responsibilities:",
    responsibilities: [
      "Experience of ASP.NET, ASP, C#.Net, CSS, JavaScript, XHTML, DHTML, XML, XSLT and IIS",
      "Good knowledge of MVC Frameworks, W3C WCAG 1.0, AJAX, LINQ and SQL.",
      "To provide/implement appropriate development solutions participating in a project through its full life cycle.",
      "To monitor and communicate progress against milestones taking remedial action where necessary.",
      "Must be a strong team player.",
      "Support of the existing systems that use a variety of technologies.",
      "An experience of working in a team, whilst being able to demonstrate the ability to work independently.",
      "Must have strong communication skills, written and verbal"
    ],
    applyText: "Email resume and cover letter to hr@effortz.com",
    email: "hr@effortz.com"
  },
  {
    title: "Salesforce Consultant (for Abu Dhabi – UAE region)",
    location: "Abu Dhabi, United Arab Emirates",
    type: "Contract / Permanent",
    intro: "Efforts Solutions IT is looking for a Salesforce Consultant who can work full time for our Abu Dhabi Office.",
    summary: "Submit your application if you are interested and exposure on below topics:",
    responsibilities: [
      "Minimum 2+ years’ experience",
      "Salesforce Consultant is responsible for leading the successful implementation and maintenance of the CRM platform.",
      "The key responsibilities include driving the project implementation, managing the implementation partner, change management, solution designing of the overall solution.",
      "Expected to work alongside business stakeholders, cross functional, technical teams and technology partners to implement key Business requirements, produce functional and technical specifications, system mapping, wireframes, and prototypes and validate the technical designs compliance with Salesforce best practices and standards.",
      "Drive the Salesforce project implementation",
      "Conduct periodic reviews for the Solution architecture being implemented by implementation partner – ensure it is as per industry best practices",
      "Conduct periodic reviews of the project implementation progress with implementation partner and report on weekly / monthly basis",
      "Analyze existing process gaps and suggest industry best practices and technology trends to optimize the Salesforce implementation and maximize Business value",
      "Research and recommend new Salesforce features and App exchange applications suited for Business requirement and support implementation and integration to Salesforce platform.",
      "Should be able to manage time effectively and prioritize production issues and enhancement requests to provide timely and effective support to Business users within defined SLAs.",
      "Document and track the change requests, support QA and Business users during internal testing and UAT",
      "Liaise with internal IT teams for integration requirements, data migration activities",
      "Strong knowledge and experience in integrating Salesforce with ERP systems for finance processes – AR/AP/Budgeting modules",
      "Good English Communicator.",
      "UAE Driving license and vehicle is preferred."
    ],
    applyText: "Email resume and cover letter to hr@effortz.com",
    email: "hr@effortz.com"
  },
  {
    title: "Marketing Executive – Arabic Speaking preferred (for Abu Dhabi – UAE region)",
    location: "Abu Dhabi, United Arab Emirates",
    type: "Contract / Permanent",
    intro: "Efforts Solutions IT is looking for a flexible and versatile Sales and Marketing Executive who can work full time on our solutions and service activities for our Abu Dhabi office.",
    summary: "Submit your application if you are interested and exposure on below topics:",
    responsibilities: [
      "Bachelor’s degree in marketing, business administration, or related field; MBA preferred",
      "Develop a marketing strategy in accordance with the overall company goals and vision",
      "Extensive experience in sales, marketing, advertising, and brand management",
      "Collect and analyze market research data and apply it to current projects",
      "Must be fluent in English, Arabic speaking will be an advantage",
      "UAE Driving license and vehicle is preferred",
      "Cold Calling",
      "Digital and Email Marketing",
      "Conduct on-line demos via the Internet",
      "Account Relationship Manager for established accounts",
      "Close Business Deals and coordinate with technical team",
      "Updating databases and using a customer relationship management (CRM) system",
      "Identify potential markets and test them extensively, Provide updated status reports with statistics concerning current marketing projects"
    ],
    applyText: "Email resume and cover letter to hr@effortz.com",
    email: "hr@effortz.com"
  },
  {
    title: "Network Engineer with Sales Experience (for Abu Dhabi – UAE region)",
    location: "Abu Dhabi, United Arab Emirates",
    type: "Contract / Permanent",
    intro: "Efforts Solutions IT is looking for a Networking Sales Engineer who can work full time for our Abu Dhabi Office.",
    summary: "Submit your application if your profile matching on below topics:",
    responsibilities: [
      "Minimum 4+ years’ experience.",
      "Hands on experience computer / server / security / network / infrastructure / storage configuration and troubleshooting.",
      "High-level knowledge in implementing IT network Infrastructure and Troubleshooting LAN, WAN, VPN Network environment. (CCNA or equivalent Certificate is preferred).",
      "Good Knowledge of Firewall Configuration.",
      "New Business Requirements gathering, supplier coordination, project sales, delivery and after sales support",
      "Liaising with any consultants, sub-contractors, supervisors, planners, quantity surveyors and the general workforce involved in the project.",
      "Carry out installation/configuration of all IT Security related systems / equipment, as per IT policies and procedures",
      "Hands on experience configuration/optimisation of multi-vendor Networking & Security products such as: F5, Barracuda, SentinelOne, Forcepoint, Solarwinds, IBM QRadar, Palo Alto, Fortinet Cisco, Fortigate, etc",
      "Understanding of IP Addressing including Subnetting and Supernetting",
      "Planning the work and efficiently organizing site facilities in order to meet agreed deadlines.",
      "Preparing reports after visiting sites.",
      "Resolving any unexpected technical difficulties, and other problems that may arise.",
      "Knowledge on Cyber Security Solutions and Services is preferred",
      "English and Arabic language preferred",
      "UAE Driving license and vehicle is preferred."
    ],
    applyText: "Email resume and cover letter to hr@effortz.com",
    email: "hr@effortz.com"
  }
];

const pageClientLogos = (clientsPage?.images || []).filter((image) => image.src.includes("/clients/"));
const assetClientLogos = legacyPublicAssets
  .filter((asset) => asset.src.includes("/images/clients/"))
  .filter((asset) => {
    const file = asset.src.split("/").pop() || "";
    return !/^client-\d+\./i.test(file) && !/^clients-logo-\d+\./i.test(file) && (asset.bytes || 0) > 1000;
  })
  .map((asset) => ({
    src: asset.src,
    alt: asset.src.split("/").pop().replace(/\.[^.]+$/, "").replace(/[-_]/g, " ")
  }));

export const clientLogos = [...pageClientLogos, ...assetClientLogos]
  .filter((image, index, list) => image.src && list.findIndex((item) => item.src === image.src) === index)
  .sort((a, b) => a.src.localeCompare(b.src))
  .map((image) => ({
    name: image.alt || image.src.split("/").pop().replace(/\.[^.]+$/, "").replace(/[-_]/g, " "),
    src: image.src,
    alt: image.alt || "Efforts Solutions IT client"
  }));

const technologyUpdateRoutes = [
  "/how-much-do-mobile-app-development-services-in-uae-cost",
  "/how-much-do-digital-marketing-services-in-uae-cost",
  "/why-use-an-it-outsourcing-company-in-uae-for-rpa-services",
  "/how-to-find-the-best-web-development-company-in-abu-dhabi",
  "/which-it-services-company-in-uae-suits-your-business-needs",
  "/how-to-choose-hr-software-abu-dhabi-for-your-business-needs",
  "/how-to-choose-the-right-website-design-company-in-abu-dhabi",
  "/which-web-development-company-suits-for-your-abu-dhabi-business",
  "/which-hosting-services-in-uae-offer-the-best-features",
  "/who-provides-managed-sharepoint-services-in-texas",
  "/wordpress-website-development-services",
  "/cloud-erp-software-2024",
  "/best-erp-software-in-uae",
  "/hire-a-digital-marketing-agency",
  "/mobile-app-development-companies-in-uae",
  "/linkedin-message-templates",
  "/aws-migration-steps-to-cloud",
  "/what-to-consider-when-moving-to-cloud",
  "/when-to-use-hybridapps",
  "/digitalmarketing-for-small-business",
  "/rpa-for-small-business",
  "/next-generation-wifi-6",
  "/ai-driven-smart-wifi",
  "/advantages-of-whatsapp-business-chatbot",
  "/rpa-in-business-transaction-services",
  "/how-to-allow-pop-ups-only-for-trusted-websites-in-chrome",
  "/stop-wasting-your-money-on-google-ads-budget",
  "/create-new-business-leads-with-chatbots",
  "/feature-restrictions-microsoft-sql-server-edition",
  "/how-can-virtual-reality-change-us",
  "/add-contact-button-instagram",
  "/add-website-browsers-trusted-sites-windows-os",
  "/mobile-marketing-strategy-and-trends",
  "/big-data-analytics",
  "/mobile-application-vs-mobile-web-version",
  "/mobile-version-website",
  "/what-to-ask-a-client-before-you-start-their-project",
  "/strategy-trends-marketing-plan",
  "/seo-expertise-tips",
  "/test-your-offer-and-price-and-be-creative",
  "/cyber-security",
  "/how-to-protect-your-organization-against-cybercrime",
  "/cybersecurity-service-provider-uae",
  "/advantages-advanced-erp-software",
  "/make-your-app-better-than-the-rest-with-4-tips",
  "/how-can-a-web-development-company-in-the-uae-benefit-a-business",
  "/advantages-of-native-mobile-app-development",
  "/erp-software-in-abu-dhabi",
  "/best-erp-solutions-businesses",
  "/quick-ways-to-find-the-top-seo-companies",
  "/best-web-design-company-uae",
  "/best-UAE-web-hosting-solutions-provider",
  "/intelligent-automation-workflow",
  "/mobile-applications-trends-UAE-2023",
  "/types-of-SEO-services-you-need-to-succeed",
  "/Local-SEO-Services-UAE",
  "/how-to-choose-right-social-media-marketing-agency",
  "/seo-abudhabi",
  "/erp-software-uae",
  "/enterprise-resource-planning",
  "/IT-software-companies-abudhabi",
  "/erp-software-security-myth",
  "/cloud-erp-software-abudhabi",
  "/iot_sensors_industries_erp",
  "/cctv_security_system_uae"
];

export const techUpdates = technologyUpdateRoutes.map((route, index) => {
  const page = findLegacyPage(route) || legacyTechnologyPages.find((item) => item.route === route);
  const image = bestContentImage(page);
  return {
    title: pageLabel(page, route),
    excerpt: pageSummary(page),
    image: image?.src || "/legacy/images/resource/technology-Update_01.jpg",
    alt: image?.alt || pageLabel(page, route),
    href: page?.route || route,
    category: pageCategory(page),
    index: index + 1
  };
}).filter((item) => item.title && item.href);
