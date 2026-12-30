export interface VisaCategory {
  id: string;
  country: string;
  code: string;
  visaTypes: string[];
  description: string;
  formOptionValue: string;
  highlights: string[];
}

export interface ProcessStep {
  step: number;
  title: string;
  subtitle: string;
  paragraphs: string[];
  checklist?: string[];
  iconName:
    | "MessageSquare"
    | "GraduationCap"
    | "FileText"
    | "ShieldCheck"
    | "Mic"
    | "PlaneTakeoff";
}

export interface TrustPillar {
  number: string;
  title: string;
  description: string;
  iconName: "Award" | "TrendingUp" | "Compass" | "MapPin";
}

export interface Differentiator {
  title: string;
  description: string;
  iconName: "BookOpenCheck" | "ClipboardCheck" | "BadgeCheck";
}

export interface OfficeLocation {
  id: string;
  tabLabel: string;
  badge: string;
  heading: string;
  organization: string;
  address: string;
  phones: { label: string; href: string }[];
  email: string;
  emailHref: string;
  hours?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  bullets?: string[];
  category: "General" | "Destinations" | "Application" | "Post-Visa";
}

export interface StudyDestinationCard {
  id: string;
  label: string;
  image: string;
  alt: string;
  href: string;
  formOptionValue?: string;
}

export const STUDY_DESTINATION_CARDS: StudyDestinationCard[] = [
  {
    id: "germany",
    label: "Study in Germany",
    image: "/images/countries/germany.jpg",
    alt: "Germany Student Visa Consultants – Study In Germany With SWEC",
    href: "https://swecvisaconsultant.com/student-visa-consultant/germany-student-visa-consultants/",
    formOptionValue: "Germany",
  },
  {
    id: "greece",
    label: "Study in Greece",
    image: "/images/countries/greece.jpg",
    alt: "Greece Student Visa Consultants – Study In Greece With SWEC",
    href: "https://swecvisaconsultant.com/student-visa-consultant/study-in-greece/",
  },
  {
    id: "hungary",
    label: "Study in Hungary",
    image: "/images/countries/hungary.jpg",
    alt: "Hungary Student Visa Consultant In Ahmedabad And Surat - SWEC",
    href: "https://swecvisaconsultant.com/student-visa-consultant/study-in-hungary/",
    formOptionValue: "Hungary",
  },
  {
    id: "usa",
    label: "Study in USA",
    image: "/images/countries/usa.jpg",
    alt: "USA Student Visa Consultants in Ahmedabad and Surat",
    href: "https://swecvisaconsultant.com/student-visa-consultant/study-in-usa-ahmedabad-surat/",
    formOptionValue: "United States",
  },
  {
    id: "uk",
    label: "Study in UK",
    image: "/images/countries/uk.jpg",
    alt: "UK Student Visa Consultancy Services in Ahmedabad & Surat",
    href: "https://swecvisaconsultant.com/student-visa-consultant/uk-student-visa-ahmedabad-surat/",
    formOptionValue: "United Kingdom",
  },
  {
    id: "canada",
    label: "Study in Canada",
    image: "/images/countries/canada.jpg",
    alt: "Expert Canada Student Visa Consultants in Ahmedabad and Surat",
    href: "https://swecvisaconsultant.com/student-visa-consultant/canada-student-visa-consultants-ahmedabad-surat/",
    formOptionValue: "Canada",
  },
  {
    id: "australia",
    label: "Study in Australia",
    image: "/images/countries/australia.jpg",
    alt: "Australia Student Visa Consultancy Services in Ahmedabad & Surat",
    href: "https://swecvisaconsultant.com/student-visa-consultant/australia-student-visa-ahmedabad-surat/",
    formOptionValue: "Australia",
  },
  {
    id: "new-zealand",
    label: "Study in New Zealand",
    image: "/images/countries/new-zealand.jpg",
    alt: "New Zealand Student Visa Consultant - SWEC",
    href: "https://swecvisaconsultant.com/student-visa-consultant/new-zealand-student-visa-ahmedabad-surat/",
    formOptionValue: "New Zealand",
  },
  {
    id: "dubai",
    label: "Study in Dubai",
    image: "/images/countries/dubai.jpg",
    alt: "Dubai Student Visa Consultancy Services in Ahmedabad & Surat",
    href: "https://swecvisaconsultant.com/student-visa-consultant/study-in-dubai/",
  },
  {
    id: "france",
    label: "Study in France",
    image: "/images/countries/france.jpg",
    alt: "Expert France Student Visa Consultants in Ahmedabad and Surat",
    href: "https://swecvisaconsultant.com/student-visa-consultant/france-student-visa-ahmedabad-surat/",
    formOptionValue: "France",
  },
];

export const HERO_TRUST_STATS = [
  { value: "20+", label: "Years of Guidance" },
  { value: "#5787", label: "ICEF Accredited Agency" },
  { value: "5+", label: "Top Study Destinations" },
  { value: "Free", label: "1-on-1 Counselling" },
] as const;

export const FORM_COUNTRIES = [
  "Australia",
  "Canada",
  "Germany",
  "Spain",
  "France",
  "United Kingdom",
  "Hungary",
  "Italy",
  "New Zealand",
  "United States",
] as const;

export const FORM_VISA_TYPES = [
  "Student Visa",
  "Dependent Visa",
  "Visitor Visa",
  "Immigration",
  "Coaching",
] as const;

export const WHY_CHOOSE_HIGHLIGHTS = [
  {
    title: "Course & University Shortlisting",
    description:
      "Tailored recommendations matched to your academic profile, budget, and career ambitions.",
  },
  {
    title: "Updated Immigration Expertise",
    description:
      "Deep, up-to-date understanding of embassy regulations across major global study destinations.",
  },
  {
    title: "Zero-Error Documentation",
    description:
      "Careful preparation of SOPs, LORs, transcripts, and financial proof to reduce refusal risks.",
  },
  {
    title: "Complete End-to-End Support",
    description:
      "From your very first free counselling session right through to pre-departure orientation.",
  },
] as const;

export const VISA_CATEGORIES: VisaCategory[] = [
  {
    id: "canada",
    country: "Canada",
    code: "CA",
    visaTypes: ["Study Permit"],
    formOptionValue: "Canada",
    description:
      "Canada offers world-class education at an affordable cost, making it a top choice for Indian students. To study in Canada, students must obtain a Study Permit. As Canada immigration consultants in Ahmedabad, we ensure your application is submitted correctly, helping you achieve your dream of studying in Canada.",
    highlights: ["PGWP pathways", "Part-time work options", "SOP tailoring"],
  },
  {
    id: "usa",
    country: "USA",
    code: "US",
    visaTypes: ["F-1 Visa", "J-1 Visa", "M-1 Visa"],
    formOptionValue: "United States",
    description:
      "The USA is home to prestigious universities, making it a popular destination for international students. As US visa consultants in Ahmedabad, we specialize in guiding students through the process of obtaining F-1, J-1, and M-1 visas, ensuring a hassle-free application process.",
    highlights: [
      "Mock F-1 interviews",
      "I-20 & SEVIS support",
      "Financial profiling",
    ],
  },
  {
    id: "uk",
    country: "United Kingdom",
    code: "UK",
    visaTypes: ["Student Visa (Tier 4)"],
    formOptionValue: "United Kingdom",
    description:
      "The UK offers a rich cultural experience and renowned educational institutions. Students need a Student Visa (formerly Tier 4) to study in the UK. As UK student visa consultants in Ahmedabad, we offer expert guidance to ensure your visa application is flawless.",
    highlights: [
      "British Council certified",
      "CAS verification",
      "IELTS waiver options",
    ],
  },
  {
    id: "australia",
    country: "Australia",
    code: "AU",
    visaTypes: ["Subclass 500 Student Visa"],
    formOptionValue: "Australia",
    description:
      "Known for its high-quality education system, Australia is a preferred study destination for Indian students. The Subclass 500 Student Visa is required to study in Australia. Our team, recognized as Australia immigration consultants in Ahmedabad, provides all the support you need to secure your student visa.",
    highlights: [
      "Genuine Student (GS) prep",
      "CoE & OSHC guidance",
      "Financial compliance",
    ],
  },
  {
    id: "germany",
    country: "Germany",
    code: "DE",
    visaTypes: ["Student Visa", "Language Course Visa"],
    formOptionValue: "Germany",
    description:
      "Germany offers a strong education system, especially in technical and engineering fields. Whether you need a Student Visa or a Language Course Visa, we provide step-by-step assistance as education consultants in Ahmedabad, ensuring that your application is prepared without any errors.",
    highlights: [
      "Engineering & STEM focus",
      "Blocked account guidance",
      "APS & filing support",
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: "Free Counseling Session",
    subtitle: "Personalized Guidance for Your Study Abroad Journey",
    iconName: "MessageSquare",
    paragraphs: [
      "The first step toward studying abroad begins with personalized counselling. As overseas education consultants in Ahmedabad, we offer free one-on-one counselling sessions where we listen to your goals, preferences, and aspirations to help you choose the right country and course for your future.",
      "Our expert student visa consultants in Ahmedabad help you identify your strengths and the best educational path based on your academic background and career goals.",
    ],
  },
  {
    step: 2,
    title: "University Selection",
    subtitle: "Making the Right Choice for Your Future",
    iconName: "GraduationCap",
    paragraphs: [
      "One of the most critical decisions in your study abroad journey is selecting the right university. SWEC Visa assists you in identifying institutions that match your academic profile, career goals, and financial resources.",
      "Our team ensures your decision is well-informed and aligned with your long-term aspirations across top global study destinations.",
    ],
  },
  {
    step: 3,
    title: "Application Process",
    subtitle: "Preparing and Submitting Your Documents",
    iconName: "FileText",
    paragraphs: [
      "With SWEC Visa, the application process becomes a seamless experience. Our consultants ensure that your SOPs (Statement of Purpose), LORs (Letters of Recommendation), academic transcripts, and financial proof are prepared accurately and professionally.",
      "Whether you are applying for a student visa for Canada, the USA, the UK, Australia, or Germany, we help your application stand out.",
    ],
  },
  {
    step: 4,
    title: "Visa Documentation Assistance",
    subtitle: "Ensuring Accuracy and Compliance",
    iconName: "ShieldCheck",
    paragraphs: [
      "The documentation required for a student visa can be extensive and meticulous. We provide thorough documentation support, ensuring every form is completed accurately and submitted on time to minimize delays or refusals.",
    ],
    checklist: [
      "Visa Application Forms",
      "Academic Transcripts",
      "Proof of Financial Resources",
      "Health Insurance",
    ],
  },
  {
    step: 5,
    title: "Visa Interview Preparation",
    subtitle: "Boosting Your Confidence for Success",
    iconName: "Mic",
    paragraphs: [
      "For many students, the visa interview is the most nerve-wracking step. Our team conducts realistic mock interview sessions for the USA, Canada, Australia, and the UK.",
      "These sessions focus on the most common questions asked by visa officers so you can answer with clarity and confidence.",
    ],
  },
  {
    step: 6,
    title: "Pre-Departure Assistance",
    subtitle: "Ensuring a Smooth Transition",
    iconName: "PlaneTakeoff",
    paragraphs: [
      "Once your visa is approved, we offer pre-departure assistance so you are fully prepared to settle into your new environment with confidence and ease.",
    ],
    checklist: [
      "Accommodation options",
      "Travel arrangements",
      "Cultural adaptation tips",
      "Health and safety guidelines",
    ],
  },
];

export const TRUST_PILLARS: TrustPillar[] = [
  {
    number: "01",
    title: "Expert Guidance from Experienced Consultants",
    description:
      "Our team is well-versed in the latest visa requirements and procedures. As Canada, Australia, UK, and USA visa consultants in Ahmedabad, we offer specialized guidance tailored to each country’s process.",
    iconName: "Award",
  },
  {
    number: "02",
    title: "High Success Rate in Visa Approvals",
    description:
      "Our meticulous attention to detail and personalized approach have resulted in a strong track record of student visa approvals across Canada, the UK, Australia, the USA, and Europe.",
    iconName: "TrendingUp",
  },
  {
    number: "03",
    title: "End-to-End Support for Your Study Abroad Journey",
    description:
      "From choosing the right course and university to securing your visa and preparing for departure, we stay with you at every milestone for a stress-free experience.",
    iconName: "Compass",
  },
  {
    number: "04",
    title: "Local Expertise and Personalized Approach",
    description:
      "Based right here in Ahmedabad, we understand the unique needs and goals of Gujarat students and offer customized solutions designed around your academic and financial profile.",
    iconName: "MapPin",
  },
];

export const DIFFERENTIATORS: Differentiator[] = [
  {
    title: "In-Depth Knowledge of Visa Requirements",
    description:
      "We stay up to date with the latest changes in visa rules and immigration policies so your application is always accurate, compliant, and aligned with current embassy standards.",
    iconName: "BookOpenCheck",
  },
  {
    title: "Comprehensive Documentation Support",
    description:
      "Our team assists with every aspect of visa documentation, ensuring forms, SOPs, and financial records are completed accurately and submitted on time to minimize delays or refusals.",
    iconName: "ClipboardCheck",
  },
  {
    title: "High Visa Approval Rate",
    description:
      "Our proven track record and careful profile review have earned the trust of thousands of students from Ahmedabad seeking reliable overseas education guidance.",
    iconName: "BadgeCheck",
  },
];

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: "ahmedabad",
    tabLabel: "Ahmedabad",
    badge: "Head Office",
    heading: "Ahmedabad Head Office",
    organization: "SWEC Education & Immigration Services",
    address:
      "502, ABC-II, H.L. College Road, Off C.G. Road, Ahmedabad, Gujarat",
    phones: [
      { label: "+91 79 48960666", href: "tel:+917948960666" },
      { label: "+91 840 126 1234", href: "tel:+918401261234" },
    ],
    email: "ahmedabad@swecvisaconsultant.com",
    emailHref: "mailto:ahmedabad@swecvisaconsultant.com",
    hours: "Mon – Sat · 10:00 AM – 6:30 PM IST",
  },
  {
    id: "surat",
    tabLabel: "Surat",
    badge: "Branch Office",
    heading: "Surat Branch Office",
    organization: "SWEC Education & Immigration Services",
    address:
      "Showroom B, 3rd floor, West Field Mall, Ghod Dod Rd, opp. to St. Xavier’s school, Adarsh Society, Athwa, Surat, Gujarat 395001",
    phones: [
      { label: "+91 89800 50831", href: "tel:+918980050831" },
      { label: "+91 8000968420", href: "tel:+918000968420" },
    ],
    email: "surat@swecvisaconsultant.com",
    emailHref: "mailto:surat@swecvisaconsultant.com",
    hours: "Mon – Sat · 10:00 AM – 6:30 PM IST",
  },
  {
    id: "uk",
    tabLabel: "UK Branch",
    badge: "International Office",
    heading: "United Kingdom Branch Office",
    organization: "SWEC Education & Immigration Services",
    address:
      "Dunwoody House, Kenton Rd, Kenton, Harrow HA3 9DH, United Kingdom",
    phones: [{ label: "+44 7949 041132", href: "tel:00447949041132" }],
    email: "uk@swecvisaconsultant.com",
    emailHref: "mailto:uk@swecvisaconsultant.com",
  },
  {
    id: "canada",
    tabLabel: "Canada Branch",
    badge: "International Office",
    heading: "Canada Branch Office",
    organization: "SWEC Education & Immigration Services",
    address: "37, Selkirk Avenue, Hamilton ON L8H5L6, Canada",
    phones: [{ label: "+1 437 988 7932", href: "tel:+14379887932" }],
    email: "canada@swecvisaconsultant.com",
    emailHref: "mailto:canada@swecvisaconsultant.com",
  },
];

export const FAQ_CATEGORIES = [
  "All",
  "General",
  "Destinations",
  "Application",
  "Post-Visa",
] as const;

export const FAQS: FaqItem[] = [
  {
    id: "role-of-consultants",
    category: "General",
    question: "What is the role of visa consultants in Ahmedabad for students?",
    answer:
      "Visa consultants in Ahmedabad, like SWEC Visa, guide students through every step of studying abroad. From shortlisting universities and courses to preparing documents and securing a student visa, we ensure a smooth application process.",
  },
  {
    id: "why-consult-overseas",
    category: "General",
    question:
      "Why should I consult an overseas education consultant in Ahmedabad?",
    answer:
      "An overseas education consultant in Ahmedabad provides expert advice on the best study destinations, application processes, visa formalities, and pre-departure preparations. This helps avoid mistakes, saving you time and effort.",
  },
  {
    id: "services-offered",
    category: "General",
    question: "What services do study abroad consultants in Ahmedabad offer?",
    answer: "Study abroad consultants in Ahmedabad, such as SWEC Visa, offer:",
    bullets: [
      "Course and university selection",
      "Application submission",
      "SOP and LOR guidance",
      "Visa application and interview preparation",
      "Pre-departure assistance, including accommodation and travel tips",
    ],
  },
  {
    id: "high-success-rate",
    category: "General",
    question:
      "How does SWEC Visa ensure a high student visa success rate in Ahmedabad?",
    answer:
      "We follow a step-by-step approach, including personalized counseling, accurate documentation, mock visa interviews, and staying updated with the latest visa regulations, ensuring high success rates for our clients in Ahmedabad.",
  },
  {
    id: "top-destinations",
    category: "Destinations",
    question:
      "What are the top study destinations recommended by Ahmedabad consultants?",
    answer:
      "Popular study destinations include Canada, the UK, Australia, and the USA due to their quality education, career opportunities, and welcoming environments for international students.",
  },
  {
    id: "need-ielts",
    category: "Application",
    question:
      "Do I need IELTS to study abroad with the help of Ahmedabad consultants?",
    answer:
      "Not necessarily. Many universities in countries like the UK, Canada, and Australia offer IELTS exemptions. SWEC Visa helps you identify such universities and ensures your eligibility for these programs.",
  },
  {
    id: "work-while-studying",
    category: "Post-Visa",
    question: "Can I work while studying abroad on a student visa?",
    answer:
      "Yes, most countries allow international students to work part-time while studying. For instance, Canada permits up to 20 hours per week during the semester.",
  },
  {
    id: "processing-time",
    category: "Application",
    question: "How long does it take to process a student visa in Ahmedabad?",
    answer:
      "The student visa processing time varies by country. SWEC Visa helps you submit accurate applications to avoid delays.",
    bullets: ["Canada: 4–6 weeks", "UK: 3 weeks", "Australia: 4–12 weeks"],
  },
  {
    id: "english-requirements",
    category: "Application",
    question: "What are the English language requirements for a student visa?",
    answer:
      "Most universities require English proficiency tests like IELTS, TOEFL, or PTE. However, some institutions in Canada, the USA, and the UK offer exemptions. SWEC Visa Ahmedabad helps you find universities with flexible language requirements.",
  },
  {
    id: "sop-contents",
    category: "Application",
    question:
      "What should I include in my Statement of Purpose (SOP) for a student visa application?",
    answer:
      "A good SOP should outline your academic background, career goals, reasons for choosing the course and country, and why you want to study abroad. At SWEC Visa Ahmedabad, we provide personalized assistance in crafting impactful SOPs to enhance your visa application.",
  },
  {
    id: "cost-of-studying",
    category: "Destinations",
    question: "What is the cost of studying abroad for Ahmedabad students?",
    answer:
      "The cost depends on the country, course, and university. We help you explore scholarships and financial aid options to reduce expenses. Approximate annual tuition fees:",
    bullets: [
      "Canada: CAD 15,000–30,000",
      "UK: £10,000–20,000",
      "Australia: AUD 20,000–40,000",
      "USA: $20,000–50,000",
    ],
  },
  {
    id: "australia-assistance",
    category: "Destinations",
    question: "How do Australia visa consultants in Ahmedabad assist students?",
    answer:
      "Australia visa consultants in Ahmedabad, like SWEC Visa, guide students through the Subclass 500 visa process, which includes:",
    bullets: [
      "Proof of enrollment in an Australian institution",
      "Genuine Student requirement documentation",
      "Financial proof and health insurance requirements",
    ],
  },
  {
    id: "canada-role",
    category: "Destinations",
    question:
      "What is the role of Canada immigration consultants in Ahmedabad?",
    answer: "Canada immigration consultants assist students with:",
    bullets: [
      "Study permit applications",
      "SOP writing tailored to Canadian visa guidelines",
      "Post-Graduation Work Permit (PGWP) information",
      "Pathways to permanent residency",
    ],
  },
  {
    id: "what-makes-swec-top",
    category: "General",
    question: "What makes SWEC Visa the top visa consultant in Ahmedabad?",
    answer:
      "SWEC Visa is recognized for its personalized approach, updated knowledge of visa regulations, and transparent processes. Our track record of helping students achieve their study abroad dreams makes us a trusted choice.",
  },
  {
    id: "visa-interviews",
    category: "Application",
    question: "What should I know about visa interviews?",
    answer:
      "Visa interviews evaluate your intent to study, financial stability, and plans after graduation. SWEC Visa conducts mock interviews to prepare you for questions like:",
    bullets: [
      "Why did you choose this university?",
      "How will you fund your education?",
      "What are your future plans after completing the course?",
    ],
  },
  {
    id: "free-consultations",
    category: "General",
    question: "Does SWEC Visa offer free consultations for Ahmedabad students?",
    answer:
      "Yes, SWEC Visa offers free consultations to understand your goals and provide tailored guidance for your study abroad plans. Our expert team ensures a smooth journey from counseling to visa approval.",
  },
  {
    id: "documents-needed",
    category: "Application",
    question: "Which documents are needed for a student visa?",
    answer:
      "Usually a valid passport, offer letter, academic records, English test score, proof of funds and a statement of purpose or similar. The exact list and amounts differ by country and change over time, so our Ahmedabad team confirms them on the official website before filing.",
  },
  {
    id: "visa-refused",
    category: "Post-Visa",
    question: "What if my student visa is refused?",
    answer:
      "We review the refusal reasons with you, check whether the problem can be fixed, and discuss reapplying or other options. A refusal does not always mean you cannot apply again, but there is no guarantee of a different result.",
  },
  {
    id: "us-f1-interview",
    category: "Destinations",
    question: "Can I practise for the US F-1 visa interview in Ahmedabad?",
    answer:
      "Yes. We explain the common questions about your course, funding and plans, and run practice interviews. The consular officer makes the final decision.",
  },
  {
    id: "spouse-and-children",
    category: "Post-Visa",
    question: "Can my spouse and children come with me?",
    answer:
      "Often yes, but it depends on the main applicant’s visa type and the country’s rules. For some student routes dependants are not allowed. We check the rules for your case before you apply.",
  },
  {
    id: "spouse-evidence",
    category: "Post-Visa",
    question: "What evidence is used for a spouse or partner visa?",
    answer:
      "Applications usually include proof of a genuine relationship such as marriage documents, joint finances, communication history and family statements, plus sponsorship or financial documents. Requirements differ by country.",
  },
  {
    id: "visitor-visa-ahmedabad",
    category: "Post-Visa",
    question: "What do I need for a visitor visa from Ahmedabad?",
    answer:
      "Typically a valid passport, travel plans, proof of funds and evidence of your ties to India, plus an invitation if you are visiting family. Each country publishes its own list, which we check for you.",
  },
];
