export const SAMPLE_SCHOLARSHIPS = [
  {
    id: 'sch-001',
    title: 'National Merit STEM Innovation Scholarship & Fellowship',
    organization: 'Ministry of Education & Science Foundation',
    category: 'STEM / Engineering',
    educationLevel: 'Undergraduate',
    awardAmount: '₹50,000 / year (Sample Demonstration Data)',
    deadline: '2026-12-15',
    eligibility: 'Enrolled in accredited B.Tech, B.E., or B.Sc program with >= 75% marks in high school / previous semesters.',
    documentsRequired: ['Academic Transcripts', 'Income Certificate', 'College ID Card', 'Statement of Purpose'],
    applicationUrl: 'https://scholarships.gov.in/',
    description: 'A premier merit scholarship and financial assistance program designed to empower underprivileged students pursuing degrees in technical and engineering fields.'
  },
  {
    id: 'sch-002',
    title: 'Women in Technology Leadership Grant',
    organization: 'Global Tech Diversity Initiative',
    category: 'Technology & Computing',
    educationLevel: 'All Higher Education',
    awardAmount: '₹75,000 one-time grant (Sample Demonstration Data)',
    deadline: '2026-11-30',
    eligibility: 'Female students pursuing Computer Science, Data Science, AI, or Information Technology.',
    documentsRequired: ['Resume', 'Letter of Recommendation', 'GitHub/Project Portfolio', 'College Enrollment Proof'],
    applicationUrl: 'https://www.womentech.net/',
    description: 'Encouraging female representation in high-tech research, open-source software, and entrepreneurial leadership.'
  },
  {
    id: 'sch-003',
    title: 'Postgraduate Research & Humanities Fellowship',
    organization: 'Indian Council of Social & Academic Research',
    category: 'Humanities & Social Sciences',
    educationLevel: 'Postgraduate / PhD',
    awardAmount: '₹35,000 / month stipend (Sample Demonstration Data)',
    deadline: '2027-01-20',
    eligibility: 'Full-time Masters or Doctoral researchers in economics, public policy, sociology, or environmental law.',
    documentsRequired: ['Research Proposal', 'UG/PG Marksheets', 'Faculty Endorsement'],
    applicationUrl: 'https://ugc.gov.in/',
    description: 'Supporting high-impact academic research addressing sustainability, governance, and social development.'
  },
  {
    id: 'sch-004',
    title: 'First-Generation College Student Assistance Fund',
    organization: 'Civic Upliftment Educational Trust',
    category: 'General Higher Education',
    educationLevel: 'Undergraduate',
    awardAmount: 'Full Tuition Support (Sample Demonstration Data)',
    deadline: '2026-12-31',
    eligibility: 'Students who are the first in their immediate family to attend university; family annual income < ₹3,00,000.',
    documentsRequired: ['Family Income Certificate', 'Affidavit of First-Generation Status', 'Admission Letter'],
    applicationUrl: 'https://www.buddy4study.com/',
    description: 'Holistic financial assistance eliminating barriers for young scholars breaking generational poverty through education.'
  }
];

export const SAMPLE_INTERNSHIPS = [
  {
    id: 'int-001',
    title: 'Junior Full-Stack Web Developer Intern',
    organization: 'CivicTech Solutions Lab',
    field: 'Web development',
    location: 'Remote / Bengaluru',
    workMode: 'Remote',
    stipend: '₹18,000 / month (Sample Demonstration Data)',
    duration: '3 Months',
    skillLevel: 'Intermediate',
    requiredSkills: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Git'],
    description: 'Work alongside senior engineers building community-facing open data platforms and municipal citizen dashboards.',
    applicationUrl: 'https://internshala.com/'
  },
  {
    id: 'int-002',
    title: 'Data Science & Analytics Intern',
    organization: 'Metro Urban Dynamics',
    field: 'Data science',
    location: 'Hyderabad / Hybrid',
    workMode: 'Hybrid',
    stipend: '₹22,000 / month (Sample Demonstration Data)',
    duration: '6 Months',
    skillLevel: 'Beginner to Intermediate',
    requiredSkills: ['Python', 'Pandas', 'SQL', 'Data Visualization', 'Tableau'],
    description: 'Analyze traffic patterns, pothole incident clusters, and municipal service response times using GIS and statistical modeling.',
    applicationUrl: 'https://internshala.com/'
  },
  {
    id: 'int-003',
    title: 'Cybersecurity Analyst Trainee',
    organization: 'DefendNet Systems',
    field: 'Cybersecurity',
    location: 'Remote',
    workMode: 'Remote',
    stipend: '₹15,000 / month (Sample Demonstration Data)',
    duration: '4 Months',
    skillLevel: 'Intermediate',
    requiredSkills: ['Network Security', 'OWASP Top 10', 'Linux', 'Vulnerability Assessment'],
    description: 'Assist in security auditing of web services, threat analysis, and educational materials for cyber fraud prevention.',
    applicationUrl: 'https://www.linkedin.com/jobs'
  },
  {
    id: 'int-004',
    title: 'AI & Machine Learning Engineering Intern',
    organization: 'Cognitive Bridge AI',
    field: 'Artificial intelligence',
    location: 'Pune / Remote',
    workMode: 'Remote',
    stipend: '₹25,000 / month (Sample Demonstration Data)',
    duration: '3 Months',
    skillLevel: 'Advanced',
    requiredSkills: ['Python', 'PyTorch', 'Transformers', 'NLP', 'FastAPI'],
    description: 'Build natural language understanding pipelines for automated problem classification and citizen support tickets.',
    applicationUrl: 'https://angel.co/'
  }
];

export const SAMPLE_PROJECTS = [
  {
    id: 'proj-001',
    title: 'Decentralized Civic Grievance Tracker',
    category: 'Web development',
    difficulty: 'Intermediate',
    skillsRequired: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs'],
    technologyStack: ['MERN Stack', 'Tailwind CSS', 'Leaflet / OpenStreetMap'],
    milestones: [
      'Design relational/document schema for complaints and authorities',
      'Implement JWT-based authentication and role-based access control',
      'Integrate interactive map for geolocation marking',
      'Deploy to cloud service with CI/CD pipeline'
    ],
    learningOutcomes: 'Master state management, authentication cookies, database indexing, and responsive UI design.'
  },
  {
    id: 'proj-002',
    title: 'AI Automated Problem Categorizer',
    category: 'Artificial intelligence',
    difficulty: 'Advanced',
    skillsRequired: ['Python', 'Scikit-Learn', 'Hugging Face', 'FastAPI'],
    technologyStack: ['Python 3.11', 'BERT / DistilBERT', 'Docker', 'SQLite'],
    milestones: [
      'Dataset collection and tokenization of public civic issues',
      'Fine-tuning a text classifier on 10+ categories',
      'Exposing inference endpoint with latency under 100ms',
      'Building web interface with input confidence scoring'
    ],
    learningOutcomes: 'Understand transformer model architecture, text preprocessing, and high-performance model serving.'
  },
  {
    id: 'proj-003',
    title: 'Vulnerability Scanner & SSL Inspector',
    category: 'Cybersecurity',
    difficulty: 'Intermediate',
    skillsRequired: ['Network Protocols', 'Python / Go', 'Security Headers'],
    technologyStack: ['Python', 'Scapy', 'Cryptography', 'HTML Reporting'],
    milestones: [
      'Socket programming to inspect TLS cipher suites',
      'Header security analyzer (CSP, HSTS, X-Frame-Options)',
      'Automated PDF report generator summarizing risk rating'
    ],
    learningOutcomes: 'Learn hands-on threat modeling, security header defense-in-depth, and automated auditing.'
  }
];

export const SAMPLE_PUBLIC_REPORTS = [
  {
    referenceNumber: 'LB-2026-POTH01',
    category: 'Pothole or Damaged Road',
    title: 'Deep crater pothole near 5th Cross Junction',
    description: 'A deep crater has formed after recent monsoon rains causing severe traffic congestion and hazards for two-wheelers. Multiple minor skids observed during peak evening hours.',
    area: 'Indiranagar 100ft Road',
    cityDistrict: 'Bengaluru East',
    coordinates: { lat: 12.9716, lng: 77.5946 },
    dateObserved: new Date('2026-10-15'),
    imageUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=800&q=80',
    status: 'In Progress',
    statusHistory: [
      { status: 'Received by LifeBridge', timestamp: new Date('2026-10-15T09:30:00Z'), notes: 'Public demo issue recorded in database.' },
      { status: 'Under Review', timestamp: new Date('2026-10-16T11:00:00Z'), notes: 'Verified location coordinates and public visibility.' },
      { status: 'In Progress', timestamp: new Date('2026-10-18T14:20:00Z'), notes: 'Sample maintenance ticket dispatched for asphalt patching.' }
    ],
    visibilitySetting: 'public'
  },
  {
    referenceNumber: 'LB-2026-LGHT02',
    category: 'Broken Streetlight',
    title: 'Non-functioning streetlights along Sector 4 Walkway',
    description: 'Four consecutive LED street poles have been completely dark for over 10 days, posing safety risks for women and evening commuters walking back from the metro station.',
    area: 'Sector 4 Community Walkway',
    cityDistrict: 'Noida',
    coordinates: { lat: 28.5355, lng: 77.3910 },
    dateObserved: new Date('2026-10-20'),
    imageUrl: 'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?auto=format&fit=crop&w=800&q=80',
    status: 'Under Review',
    statusHistory: [
      { status: 'Received by LifeBridge', timestamp: new Date('2026-10-20T19:45:00Z'), notes: 'Report submitted via public portal.' },
      { status: 'Under Review', timestamp: new Date('2026-10-21T10:15:00Z'), notes: 'Marked for electric grid pole inspection.' }
    ],
    visibilitySetting: 'public'
  },
  {
    referenceNumber: 'LB-2026-GARB03',
    category: 'Garbage Accumulation',
    title: 'Overflowing municipal trash bin blocking pedestrian sidewalk',
    description: 'Uncollected domestic waste spilling onto main road corner for over a week, causing foul odor and health hazard near the primary school.',
    area: 'Market Circle Road',
    cityDistrict: 'Pune Central',
    coordinates: { lat: 18.5204, lng: 73.8567 },
    dateObserved: new Date('2026-10-22'),
    imageUrl: 'https://images.unsplash.com/photo-1605600659873-d808a13e4d2a?auto=format&fit=crop&w=800&q=80',
    status: 'Received by LifeBridge',
    statusHistory: [
      { status: 'Received by LifeBridge', timestamp: new Date('2026-10-22T08:15:00Z'), notes: 'Incident logged with attached sample photograph reference.' }
    ],
    visibilitySetting: 'public'
  },
  {
    referenceNumber: 'LB-2026-WATR04',
    category: 'Water Leakage',
    title: 'Main pipeline burst causing waterlogging on Ring Road',
    description: 'Treated drinking water pipe leakage overflowing onto the arterial street for the past 48 hours, eroding the asphalt surface and disrupting bus traffic.',
    area: 'Ring Road Sector 12',
    cityDistrict: 'Hyderabad West',
    coordinates: { lat: 17.4483, lng: 78.3915 },
    dateObserved: new Date('2026-10-25'),
    imageUrl: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=800&q=80',
    status: 'Resolved',
    statusHistory: [
      { status: 'Received by LifeBridge', timestamp: new Date('2026-10-25T07:10:00Z'), notes: 'Emergency water pressure anomaly flagged.' },
      { status: 'Under Review', timestamp: new Date('2026-10-25T08:30:00Z'), notes: 'Field valve inspection scheduled by water board.' },
      { status: 'In Progress', timestamp: new Date('2026-10-25T13:00:00Z'), notes: 'Excavation team replaced cracked feeder joint.' },
      { status: 'Resolved', timestamp: new Date('2026-10-26T17:00:00Z'), notes: 'Pipeline pressure normalized and road surface dried.' }
    ],
    visibilitySetting: 'public'
  },
  {
    referenceNumber: 'LB-2026-FOOT05',
    category: 'Damaged Footpath',
    title: 'Broken walkway pavers and open cable trench near Metro Exit',
    description: 'Pedestrian pavement slabs are severely fractured and open electrical wiring conduits are exposed, creating a high trip hazard for seniors and school children.',
    area: 'Station Plaza Boulevard',
    cityDistrict: 'Delhi North',
    coordinates: { lat: 28.7041, lng: 77.1025 },
    dateObserved: new Date('2026-10-27'),
    imageUrl: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=800&q=80',
    status: 'In Progress',
    statusHistory: [
      { status: 'Received by LifeBridge', timestamp: new Date('2026-10-27T11:20:00Z'), notes: 'Walkway grievance received.' },
      { status: 'Under Review', timestamp: new Date('2026-10-28T09:40:00Z'), notes: 'Public works department notified of exposed trench.' },
      { status: 'In Progress', timestamp: new Date('2026-10-29T14:15:00Z'), notes: 'Conduit covered with temporary protective grating.' }
    ],
    visibilitySetting: 'public'
  },
  {
    referenceNumber: 'LB-2026-SEWG06',
    category: 'Drainage or Sewage Problem',
    title: 'Overflowing storm drain causing stagnant water near Community Clinic',
    description: 'Blocked municipal culvert is causing dark stagnant water to accumulate across the entrance of the primary healthcare center. Mosquito breeding risk reported by local residents.',
    area: 'Ward 8 Health Center Road',
    cityDistrict: 'Chennai South',
    coordinates: { lat: 13.0827, lng: 80.2707 },
    dateObserved: new Date('2026-10-28'),
    status: 'Under Review',
    statusHistory: [
      { status: 'Received by LifeBridge', timestamp: new Date('2026-10-28T16:00:00Z'), notes: 'Civic health alert logged.' },
      { status: 'Under Review', timestamp: new Date('2026-10-29T10:00:00Z'), notes: 'Desilting machine requested for culvert clearance.' }
    ],
    visibilitySetting: 'public'
  }
];
