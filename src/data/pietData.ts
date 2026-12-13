import pietLogoImg from '../assets/images/official/piet_logo.png';
import campusHeroImg from '../assets/images/official/main_building_alt.jpg';
import campusSideImg from '../assets/images/official/main_building.jpg';
import academicBlockImg from '../assets/images/official/academic_block.jpg';
import ideaLabImg from '../assets/images/official/idea_lab.jpg';
import pbicHubImg from '../assets/images/official/research_innovation.jpg';
import aiComputingImg from '../assets/images/official/ai_lab.jpg';
import tpoOfficeImg from '../assets/images/official/tpo_cell.jpg';
import amphitheaterImg from '../assets/images/official/aarohan_fest.jpg';
import libraryImg from '../assets/images/official/central_library.jpg';
import conferenceImg from '../assets/images/official/conference_icracs.jpg';
import hostelImg from '../assets/images/official/hostel_building.jpg';

export const IMAGES = {
  logo: pietLogoImg,
  campusHero: campusHeroImg,
  campusSide: campusSideImg,
  academicBlock: academicBlockImg,
  ideaLab: ideaLabImg,
  pbicHub: pbicHubImg,
  aiComputing: aiComputingImg,
  tpoOffice: tpoOfficeImg,
  amphitheater: amphitheaterImg,
  library: libraryImg,
  conference: conferenceImg,
  hostel: hostelImg,
} as const;

export interface ProgramItem {
  id: string;
  code: string;
  title: string;
  degree: string;
  levelLabel: 'UNDERGRADUATE' | 'SPECIALIZATION' | 'NEP 2020';
  accentTone: 'blue' | 'amber' | 'emerald';
  department: string;
  category: 'Core Computing' | 'AI & Data' | 'IoT & Emerging';
  duration: string;
  intakeLabel: string;
  accreditation: string;
  summary: string;
  highlights: string[];
  minorTracks: string[];
  labs: string[];
  eligibility: string;
  careerPaths: string[];
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'cse',
    code: 'B.Tech — 01',
    title: 'B.Tech Computer Science & Engineering',
    degree: 'Bachelor of Technology',
    levelLabel: 'UNDERGRADUATE',
    accentTone: 'blue',
    department: 'Department of Computer Science & Engineering',
    category: 'Core Computing',
    duration: '4 years',
    intakeLabel: 'NBA Accredited',
    accreditation: 'NBA Accredited · UGC Autonomous Curriculum',
    summary:
      'Software engineering, algorithms, cloud systems, cyber security, and mandatory semester industry capstone projects.',
    highlights: [
      'Outcome-Based Education (OBE) framework with autonomous evaluation',
      'Mandatory semester-long industrial internship and capstone engineering',
      'Minor honors tracks in Cyber Security, AI & ML, or VLSI Design',
      'Active PIET-ACM and PIET-IEEE technical chapters and coding labs',
    ],
    minorTracks: ['Artificial Intelligence & ML', 'Cyber Security', 'Cloud Systems'],
    labs: ['Advanced Algorithms & Systems Lab', 'Cloud & DevOps Computing Lab', 'Software Engineering Studio'],
    eligibility:
      '10+2 with Physics & Mathematics (minimum 45% aggregate; 40% for reserved categories) via REAP counselling, JEE Main score, or direct institutional counselling.',
    careerPaths: ['Software Development Engineer', 'Systems Architect', 'Cloud Infrastructure Engineer', 'Security Analyst'],
  },
  {
    id: 'ai-ds',
    code: 'B.Tech — 02',
    title: 'B.Tech Artificial Intelligence & Data Science',
    degree: 'Bachelor of Technology',
    levelLabel: 'SPECIALIZATION',
    accentTone: 'amber',
    department: 'Department of Artificial Intelligence & Data Science',
    category: 'AI & Data',
    duration: '4 years',
    intakeLabel: 'AWS Backed',
    accreditation: 'Established 2021 · Industry-Backed (AWS Academy)',
    summary:
      'Machine learning, neural networks, big data analytics, and computer vision supported by dedicated AI computing labs.',
    highlights: [
      'Dedicated department founded in 2021 for applied AI & analytics research',
      'Cloud computing & machine learning coursework supported by AWS resources',
      'Hands-on dataset pipelines, computer vision, and generative modeling labs',
      'Direct research mentoring toward IPR filings and IEEE/Springer publications',
    ],
    minorTracks: ['Deep Learning & Vision', 'Big Data Analytics', 'Financial Quantitative Modeling'],
    labs: ['AI & Neural Computing Lab', 'Big Data & Visualization Studio', 'AICTE IDEA Lab Access'],
    eligibility:
      '10+2 with Physics & Mathematics via Rajasthan Engineering Admission Process (REAP), JEE Main, or Management Quota per AICTE/RTU norms.',
    careerPaths: ['Machine Learning Engineer', 'Data Scientist', 'AI Research Associate', 'Analytics Consultant'],
  },
  {
    id: 'cse-iot',
    code: 'B.Tech — 03',
    title: 'B.Tech CSE with Internet of Things (IoT)',
    degree: 'Bachelor of Technology',
    levelLabel: 'SPECIALIZATION',
    accentTone: 'emerald',
    department: 'Department of Internet of Things',
    category: 'IoT & Emerging',
    duration: '4 years',
    intakeLabel: 'IDEA Lab Track',
    accreditation: 'AICTE Approved · Integrated with AICTE IDEA Lab',
    summary:
      'Embedded hardware, smart sensor networks, robotics, automation, and cloud telemetry built inside the AICTE IDEA Lab.',
    highlights: [
      'Direct fabrication and PCB prototyping access inside the AICTE IDEA Lab',
      'Sensor networks, microcontroller architecture, and real-time embedded Linux',
      'Robotics, Virtual Reality (VR), and smart-city automation student projects',
      'Strong patent pipeline with over 120 institute-wide IPR filings including IoT & Robotics',
    ],
    minorTracks: ['VLSI Design', 'Robotics & Automation', 'Industrial Telemetry'],
    labs: ['AICTE IDEA Lab', 'Embedded Systems & Sensor Lab', 'Robotics & Smart Automation Workbench'],
    eligibility:
      '10+2 PCM qualification through REAP counselling or direct admission per AICTE and RTU Kota norms.',
    careerPaths: ['IoT Solutions Architect', 'Embedded Systems Engineer', 'Robotics Firmware Developer', 'Hardware Automation Lead'],
  },
  {
    id: 'cse-ai',
    code: 'B.Tech — 04',
    title: 'B.Tech CSE with Artificial Intelligence',
    degree: 'Bachelor of Technology',
    levelLabel: 'SPECIALIZATION',
    accentTone: 'blue',
    department: 'Department of Computer Science & Engineering',
    category: 'AI & Data',
    duration: '4 years',
    intakeLabel: 'Autonomous',
    accreditation: 'AICTE Approved · Autonomous Specialization',
    summary:
      'Intelligent software systems, natural language processing, neural architectures, and production machine learning deployment.',
    highlights: [
      'Core CSE fundamentals paired with specialized AI algorithms from semester three',
      'Practical neural network engineering, robotics vision, and cognitive systems',
      'Participation in Smart India Hackathon and national AI prototyping tracks',
      'Research collaboration through ICRACS and ICIMMI international conferences',
    ],
    minorTracks: ['Autonomous Systems', 'Natural Language Engineering', 'Edge AI'],
    labs: ['Intelligent Systems Lab', 'Computer Vision Workbench', 'High-Performance Compute Cluster'],
    eligibility:
      '10+2 PCM with requisite aggregate through REAP state counselling or direct institutional admission guidelines.',
    careerPaths: ['AI Software Engineer', 'NLP Specialist', 'Computer Vision Developer', 'Applied Scientist'],
  },
  {
    id: 'cse-ds',
    code: 'B.Tech — 05',
    title: 'B.Tech CSE with Data Science',
    degree: 'Bachelor of Technology',
    levelLabel: 'SPECIALIZATION',
    accentTone: 'amber',
    department: 'Department of Computer Science & Engineering',
    category: 'AI & Data',
    duration: '4 years',
    intakeLabel: 'Autonomous',
    accreditation: 'AICTE Approved · Autonomous Specialization',
    summary:
      'Data mining, distributed big data systems, predictive analytics, and enterprise visualization built atop a CSE core.',
    highlights: [
      'Statistical inference, Python/R ecosystems, and distributed warehouse design',
      'Real-world enterprise analytics projects with industry partners',
      'Training in business intelligence, visualization, and ethical data governance',
      'Integrated placement readiness modules for consulting and IT analytics roles',
    ],
    minorTracks: ['Business Intelligence', 'Distributed Data Systems', 'Cyber Analytics'],
    labs: ['Data Mining & Analytics Lab', 'Database Architecture Lab', 'Enterprise Cloud Studio'],
    eligibility:
      '10+2 with Physics and Mathematics through REAP counselling, JEE Main merit, or institutional seat allocation.',
    careerPaths: ['Data Engineer', 'BI Architect', 'Quantitative Analyst', 'Product Data Analyst'],
  },
  {
    id: 'cse-hindi',
    code: 'B.Tech — 06',
    title: 'B.Tech Computer Engineering (Hindi)',
    degree: 'Bachelor of Technology · NEP 2020 Initiative',
    levelLabel: 'NEP 2020',
    accentTone: 'emerald',
    department: 'Department of Computer Science & Engineering',
    category: 'Core Computing',
    duration: '4 years',
    intakeLabel: 'Regional Track',
    accreditation: 'AICTE Approved · Regional Language Initiative',
    summary:
      'Pioneering NEP 2020 language-inclusive engineering degree combining Hindi technical clarity with global coding rigor.',
    highlights: [
      'Aligned with National Education Policy (NEP 2020) for accessible technical mastery',
      'Dedicated bilingual faculty, localized technical glossaries, and identical coding rigor',
      'Full access to central placements, AICTE IDEA Lab, and student chapters',
      'Optional honours and minor certifications matching mainstream B.Tech cohorts',
    ],
    minorTracks: ['Software Development', 'Web & Mobile Systems', 'Digital Governance'],
    labs: ['Programming Foundations Lab', 'Open Source Computing Lab', 'Central Innovation Studio'],
    eligibility:
      '10+2 with Physics & Mathematics as per AICTE / RTU Kota and REAP eligibility regulations.',
    careerPaths: ['Software Developer', 'Public-Sector Systems Engineer', 'Application Developer', 'Technical Educator'],
  },
];

export interface DepartmentCardItem {
  id: string;
  name: string;
  meta: string;
  icon: 'code' | 'brain' | 'cpu' | 'book' | 'wrench' | 'rocket';
  programId?: string;
  description: string;
}

export const DEPARTMENTS: DepartmentCardItem[] = [
  {
    id: 'dept-cse',
    name: 'Computer Science & Engineering',
    meta: 'NBA Accredited · 6+ Computing Labs',
    icon: 'code',
    programId: 'cse',
    description: 'Core software engineering, algorithms, NEP 2020 Hindi track, and PIET-ACM / PIET-IEEE technical societies.',
  },
  {
    id: 'dept-aids',
    name: 'Artificial Intelligence & Data Science',
    meta: 'Est. 2021 · AWS Cloud Integration',
    icon: 'brain',
    programId: 'ai-ds',
    description: 'Dedicated interdisciplinary department driving machine intelligence, computer vision, and big data research.',
  },
  {
    id: 'dept-iot',
    name: 'Internet of Things & Robotics',
    meta: 'Sensor Networks · Embedded Systems',
    icon: 'cpu',
    programId: 'cse-iot',
    description: 'Hardware-software co-design, VLSI minor tracks, smart automation, and Virtual Reality student labs.',
  },
  {
    id: 'dept-as',
    name: 'Applied Sciences & Humanities',
    meta: 'First-Year Core · 7 Foundation Labs',
    icon: 'book',
    programId: 'cse',
    description: 'Engineering Mathematics, Physics, Chemistry, Communication, and Aarambh orientation for incoming cohorts.',
  },
  {
    id: 'dept-idealab',
    name: 'AICTE IDEA & Prototyping Lab',
    meta: '120+ Patents · 200+ Prototypes',
    icon: 'wrench',
    programId: 'cse-iot',
    description: 'AICTE-sponsored 24×7 STEM maker space with 3D printing, PCB prototyping, and robotics instrumentation.',
  },
  {
    id: 'dept-pbic',
    name: 'PBIC & R&D Incubation Cell',
    meta: 'Startup Mentorship · IPR Support',
    icon: 'rocket',
    programId: 'ai-ds',
    description: 'Poornima Business Incubation Center supporting student founders, prototype grants, and industry MOUs.',
  },
];

export interface CampusHighlightCard {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: 'library' | 'flask' | 'monitor' | 'building';
  tag: string;
  fullDetail: string;
}

export const CAMPUS_SHOWCASE: CampusHighlightCard[] = [
  {
    id: 'central-library',
    title: 'Central Library',
    description: 'Extensive technical volumes, IEEE/ACM e-journals, and sunlit reading halls.',
    image: IMAGES.library,
    icon: 'library',
    tag: 'Academic Commons',
    fullDetail:
      'PIET’s Central Library supports undergraduate coursework and faculty research with engineering textbooks, national/international journals, digital database terminals, and quiet reading rooms.',
  },
  {
    id: 'idea-lab',
    title: 'AICTE IDEA Lab',
    description: 'Industry-grade fabrication, robotics, and rapid STEM prototyping studio.',
    image: IMAGES.ideaLab,
    icon: 'flask',
    tag: 'AICTE Sponsored',
    fullDetail:
      'Equipped with 3D printers, vertical milling units, microcontroller benches, and IoT test rigs, the AICTE IDEA Lab powers Smart India Hackathon builds and over 120 institute patent filings.',
  },
  {
    id: 'pbic-hub',
    title: 'Innovation & PBIC Hub',
    description: 'Poornima Business Incubation Centre, MODROB Lab, and IPR Cell under one roof.',
    image: IMAGES.pbicHub,
    icon: 'monitor',
    tag: 'Startup & R&D',
    fullDetail:
      'Houses the Poornima Business Incubation Center (PBIC) and IPR Cell—offering student startups workspace, seed guidance, industry mentors, and patent filing incentives.',
  },
  {
    id: 'aarohan-campus',
    title: 'Aarohan & Student Life',
    description: '1,000-seat amphitheater, annual fests, IEEE/ACM chapters, and hostels.',
    image: IMAGES.amphitheater,
    icon: 'building',
    tag: 'Vibrant Culture',
    fullDetail:
      'From Aarohan—Poornima’s flagship techno-cultural festival—to PIET-IEEE, PIET-ACM, NSS, Red Ribbon Club, and on-campus hostels with sports complexes, students lead across every domain.',
  },
];

export interface PlacementBatch {
  year: string;
  label: string;
  highestPackage: string;
  highestValue: number;
  averagePackage: string;
  averageValue: number;
  medianPackage: string;
  medianValue: number;
  summary: string;
  keyDomains: string[];
}

export const PLACEMENT_BATCHES: PlacementBatch[] = [
  {
    year: '2025',
    label: '2025 Batch',
    highestPackage: '₹15.00 LPA',
    highestValue: 15.0,
    averagePackage: '₹4.58 LPA',
    averageValue: 4.58,
    medianPackage: '₹4.20 LPA',
    medianValue: 4.2,
    summary:
      'Strong upward trajectory in peak PIET offers driven by product engineering, AI/data roles, and full-semester industry internships coordinated by the Corporate Relations Cell.',
    keyDomains: ['Product Engineering', 'AI & Data Analytics', 'Enterprise Cloud & IT Services', 'Core Embedded & Automation'],
  },
  {
    year: '2024',
    label: '2024 Batch',
    highestPackage: '₹12.00 LPA',
    highestValue: 12.0,
    averagePackage: '₹4.62 LPA',
    averageValue: 4.62,
    medianPackage: '₹4.00 LPA',
    medianValue: 4.0,
    summary:
      'Consistent campus recruitment across multinational IT services, consulting practices, and software product firms with structured mock drives and skill-enhancement bootcamps.',
    keyDomains: ['Software Consulting', 'Full-Stack Development', 'QA & Cloud Operations', 'Engineering Design Services'],
  },
  {
    year: '2023',
    label: '2023 Batch',
    highestPackage: '₹11.70 LPA',
    highestValue: 11.7,
    averagePackage: '₹4.93 LPA',
    averageValue: 4.93,
    medianPackage: '₹5.00 LPA',
    medianValue: 5.0,
    summary:
      'High median compensation reflecting balanced cohort-wide placement readiness across core computer science and emerging computing disciplines.',
    keyDomains: ['Enterprise Software', 'IT Consulting', 'Digital Transformation', 'Core Engineering Solutions'],
  },
];

export const TOP_RECRUITERS = [
  { name: 'Cognizant', sector: 'IT Services & Consulting' },
  { name: 'Infosys', sector: 'Digital Services & Engineering' },
  { name: 'IBM', sector: 'Enterprise Technology & AI' },
  { name: 'Wipro', sector: 'Global Technology Consulting' },
  { name: 'TCS', sector: 'Software & Systems Integration' },
  { name: 'Accenture', sector: 'Strategy & Cloud Consulting' },
  { name: 'Microsoft', sector: 'IT & Cloud Profiles' },
  { name: 'Genpact', sector: 'Analytics & Digital Operations' },
  { name: 'L&T', sector: 'Core Engineering & Infrastructure' },
  { name: 'Pinnacle Infotech', sector: 'BIM & Engineering Solutions' },
  { name: 'Pratham Software', sector: 'Product & Software Engineering' },
  { name: 'Poornima Group Pool', sector: 'Peak Group Offers up to ₹44+ LPA' },
];

export interface NoticeItem {
  id: string;
  tag: 'AUTONOMOUS' | 'CONFERENCE' | 'ADMISSION' | 'ACADEMIC';
  tone: 'amber' | 'blue' | 'emerald';
  title: string;
  summary: string;
  date: string;
  detail: string;
}

export const NOTICES: NoticeItem[] = [
  {
    id: 'notice-autonomous',
    tag: 'AUTONOMOUS',
    tone: 'amber',
    title: 'UGC Autonomous Curriculum & Academic Calendar 2026–27 Published',
    summary: 'Updated autonomous syllabus with minor tracks in AI & ML, Cyber Security, and VLSI Design.',
    date: '18 Aug 2026',
    detail:
      'Following UGC & RTU Kota conferment of Autonomous Status, PIET has published the 2026–27 odd and even semester schedules featuring Outcome-Based Education (OBE) credits, continuous assessment, and mandatory capstone internships.',
  },
  {
    id: 'notice-conferences',
    tag: 'CONFERENCE',
    tone: 'blue',
    title: 'ICRACS, ICIMMI & ICISRI International Conference Submissions Open',
    summary: 'Peer-reviewed international tracks in AI, computer vision, semiconductors, robotics, and IPR.',
    date: '16 Aug 2026',
    detail:
      'The R&D and IPR Cell invites faculty researchers and undergraduate scholars to submit original manuscripts for PIET’s recurring international proceedings (ICRACS, ICIMMI, ICISRI, and ICIIPSD) indexed with IEEE, ACM, and Springer partners.',
  },
  {
    id: 'notice-admissions',
    tag: 'ADMISSION',
    tone: 'emerald',
    title: 'REAP & Direct B.Tech Admissions 2026–27 Counselling Desk Open',
    summary: 'Walk-in Sitapura campus counselling and helpline assistance for B.Tech & NEP Hindi cohorts.',
    date: '12 Aug 2026',
    detail:
      'Prospective 10+2 PCM candidates may register through Rajasthan Engineering Admission Process (REAP), JEE Main merit, or PIET Sitapura’s direct admissions desk (+91-9928666222 / admission@poornima.org).',
  },
  {
    id: 'notice-idea',
    tag: 'ACADEMIC',
    tone: 'blue',
    title: 'AICTE IDEA Lab & PBIC Prototype Seed Grant Cohort Announced',
    summary: 'Student teams building AI, IoT, robotics, and healthcare hardware can apply for fabrication funding.',
    date: '05 Aug 2026',
    detail:
      'Undergraduate innovator squads registered with PBIC and the AICTE IDEA Lab receive access to 3D fabrication, sensor kits, faculty mentors, and full IPR patent filing support.',
  },
];

export interface EventItem {
  id: string;
  day: string;
  month: string;
  category: string;
  title: string;
  timeVenue: string;
  description: string;
}

export const UPCOMING_EVENTS: EventItem[] = [
  {
    id: 'evt-icracs',
    day: '24',
    month: 'SEP',
    category: 'CONFERENCE',
    title: 'ICRACS & ICIMMI Symposium',
    timeVenue: '10:00 AM · Dr. S.M. Seth Auditorium',
    description:
      'International Conference on Recent Advances in Artificial Intelligence, Computer Vision & Smart Systems hosted at PIET Jaipur.',
  },
  {
    id: 'evt-sih',
    day: '04',
    month: 'OCT',
    category: 'HACKATHON',
    title: 'PIET Innovate X & SIH Sprint',
    timeVenue: '9:00 AM · AICTE IDEA Lab & PBIC',
    description:
      '36-hour software, AI, cloud, and IoT prototyping challenge joining PIET’s legacy of 10+ hackathons and 200+ shipped prototypes.',
  },
  {
    id: 'evt-aarohan',
    day: '18',
    month: 'NOV',
    category: 'CULTURAL FEST',
    title: 'Aarohan Annual Techno-Cultural Fest',
    timeVenue: '5:00 PM · 1,000-Seat Amphitheater',
    description:
      'Poornima’s flagship annual festival uniting students across Rajasthan for cultural evenings, live concerts, sports, and technical events.',
  },
];

export interface QuoteItem {
  id: string;
  quote: string;
  initials: string;
  author: string;
  role: string;
}

export const QUOTES: QuoteItem[] = [
  {
    id: 'quote-vision',
    quote:
      'PIET strives to create a knowledge-based society with scientific temper through cutting-edge technologies, innovative research, and an environment where students turn ideas into reality.',
    initials: 'DG',
    author: 'Dr. Dinesh Goyal',
    role: 'Principal & Director · PIET Jaipur (NAAC Grade ‘A’)',
  },
  {
    id: 'quote-chairman',
    quote:
      'Since founding the Poornima Group under Shanti Education Society, our commitment has remained unwavering: disciplined engineering fundamentals paired with ethical leadership and real-world readiness.',
    initials: 'SS',
    author: 'Ar. Shashikant Singhi',
    role: 'Chairman · Poornima Group, Jaipur',
  },
  {
    id: 'quote-director',
    quote:
      'With UGC Autonomous status, our AICTE IDEA Lab, and Poornima Business Incubation Center, every student gains the mentorship and hands-on lab access needed to build, patent, and lead.',
    initials: 'RS',
    author: 'Ar. Rahul Singhi',
    role: 'Director · Poornima Group, Jaipur',
  },
];

export const ACCREDITATIONS = [
  {
    authority: 'University Grants Commission (UGC)',
    status: 'Autonomous Institution',
    detail: 'Conferred Autonomous Status alongside RTU Kota, enabling agile industry-aligned curricula, autonomous examination, and multidisciplinary minor degrees.',
  },
  {
    authority: 'NAAC Accreditation',
    status: 'Grade "A"',
    detail: 'Accredited with Grade "A" by the National Assessment and Accreditation Council for sustained excellence in teaching, research, and governance.',
  },
  {
    authority: 'National Board of Accreditation (NBA)',
    status: 'Program Accredited',
    detail: 'Core undergraduate engineering programs recognized for Outcome-Based Education (OBE) rigor and continuous academic quality assurance.',
  },
  {
    authority: 'Rajasthan Technical University (RTU)',
    status: 'Top-Tier QIV Standing',
    detail: 'Consistently ranked among the premier engineering colleges in Rajasthan under RTU Quality Index Value (QIV) evaluations.',
  },
  {
    authority: 'AICTE & National Frameworks',
    status: 'AICTE Approved · NIRF & QS I-Gauge',
    detail: 'Approved by AICTE New Delhi, home to an AICTE IDEA Lab, and active participant in NIRF Engineering/Innovation and QS I-Gauge evaluations.',
  },
];

export const LEADERSHIP = [
  {
    name: 'Ar. Shashikant Singhi',
    role: 'Chairman, Poornima Group',
    bio: 'Visionary educationist and architect who founded the Poornima Group of institutions under the Shanti Education Society in 2000, guiding PIET’s Board of Governors.',
  },
  {
    name: 'Ar. Rahul Singhi',
    role: 'Director, Poornima Group',
    bio: 'Architect and edu-preneur leading strategic development, contemporary teaching methodologies, international collaborations, and institutional innovation across Poornima.',
  },
  {
    name: 'Dr. Dinesh Goyal',
    role: 'Principal & Director, PIET Jaipur',
    bio: 'Professor of Computer Science & Engineering steering PIET’s autonomous academic framework, research & IPR growth, AICTE IDEA Lab, and NAAC Grade "A" quality benchmarks.',
  },
];
