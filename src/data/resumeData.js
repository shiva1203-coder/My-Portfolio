export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const PERSONAL_INFO = {
  name: 'Shivaganesh A',
  initials: 'SG',
  headline: 'Computer Science Engineering Student',
  roles: [
    'Computer Science Engineering Student',
    'Aspiring Software Developer',
    'AI & UI/UX Enthusiast',
  ],
  heroDescription:
    "I'm a Computer Science Engineering student passionate about software development, artificial intelligence, machine learning, and user interface design. I enjoy building intelligent applications and creating meaningful digital experiences.",
  professionalSummary:
    'Computer Science Engineering student skilled in Python, React and Figma, with hands-on experience in machine learning, deep learning and UI/UX design. Seeking a software developer role to build user-friendly, efficient applications while continuing to learn.',
  location: 'Kumbakonam, Tamil Nadu, India',
  degree: 'Bachelor of Engineering – Computer Science Engineering',
  graduationYear: '2027',
  phone: '+91-8072272790',
  phoneHref: 'tel:+918072272790',
  email: 'a.shivaganesh1203@gmail.com',
  emailHref: 'mailto:a.shivaganesh1203@gmail.com',
  portfolioUrl: 'https://shivaganeshanand.vercel.app',
  portfolioDisplay: 'shivaganeshanand.vercel.app',
  resumePdfPath: '/Shivaganesh_A_Resume.pdf',
  resumeFileName: 'Shivaganesh_A_Resume.pdf',
  profileImagePath: '/images/profile.jpg',
  socials: {
    github: 'https://github.com/shiva1203-coder',
    linkedin: 'https://linkedin.com/in/shivaganesh-a',
    leetcode: 'https://leetcode.com/Shivaganesh1203',
  },
};

export const EDUCATION_DATA = {
  higherEducation: {
    id: 'be-cse',
    degree: 'Bachelor of Computer Science Engineering',
    institution: 'Paavai Engineering College',
    duration: '2023–2027',
    cgpa: 7.13,
    scaleLabel: 'CGPA',
  },
  schoolEducation: [
    {
      id: 'hsc',
      qualification: 'Higher Secondary Certificate (HSC)',
      institution: 'ARR Matriculation Higher Secondary School',
      year: '2023',
      percentage: 52,
      percentageDisplay: '52%',
      accent: 'emerald',
    },
    {
      id: 'sslc',
      qualification: 'Secondary School Leaving Certificate (SSLC)',
      institution: 'Maharishi Vidya Mandir Senior Secondary School',
      year: '2021',
      percentage: 71.4,
      percentageDisplay: '71.4%',
      accent: 'gold',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    category: 'Programming Languages',
    iconKey: 'code',
    accent: 'from-emerald-500 to-teal-400',
    skills: ['C', 'Python', 'Java'],
  },
  {
    id: 'web',
    category: 'Web Development',
    iconKey: 'globe',
    accent: 'from-teal-500 to-cyan-400',
    skills: ['HTML', 'React JS'],
  },
  {
    id: 'database',
    category: 'Database',
    iconKey: 'database',
    accent: 'from-emerald-500 to-amber-400',
    skills: ['MySQL', 'MongoDB'],
  },
  {
    id: 'ml',
    category: 'Machine Learning',
    iconKey: 'brain',
    accent: 'from-amber-500 to-orange-400',
    skills: ['Deep Learning', 'CNN', 'EfficientNet-B0', 'Scikit-learn'],
  },
  {
    id: 'design',
    category: 'Design Tools',
    iconKey: 'palette',
    accent: 'from-rose-500 to-amber-400',
    skills: ['Figma', 'Canva'],
  },
  {
    id: 'uiux',
    category: 'UI/UX',
    iconKey: 'layers',
    accent: 'from-teal-500 to-emerald-400',
    skills: ['User Interface Design', 'Web Page Design', 'Prototyping'],
  },
];

export const PROJECTS_DATA = [
  {
    id: 'derma-deduct',
    title: 'DermaDeduct: AI-Based Skin Disease Detection',
    date: 'August 2026',
    category: 'AI & Full-Stack Web',
    visualType: 'derma',
    technologies: ['Deep Learning', 'EfficientNet-B0', 'MongoDB', 'Web Development'],
    summary:
      'Developed a web-based AI system to detect skin diseases from images using the EfficientNet-B0 deep learning model, trained on HAM10000 and SCIN datasets with a MongoDB backend.',
    highlights: [
      'Developed a web-based AI system to detect skin diseases from images using the EfficientNet-B0 deep learning model.',
      'Used the HAM10000 and SCIN datasets to train the model and MongoDB as the backend database.',
    ],
    datasets: ['HAM10000', 'SCIN'],
    architecture: [
      'Web Interface for Image Upload & Result Inspection',
      'EfficientNet-B0 Deep Learning Classification Pipeline',
      'MongoDB Backend Database Integration',
    ],
    // Set actual URLs when repository or live deployment links are available
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'epileptic-seizure-detection',
    title: 'Brain Epileptic Seizure Detection Using Deep Learning',
    date: 'September 2024',
    category: 'Deep Learning & Healthcare',
    visualType: 'eeg',
    technologies: ['Deep Learning', 'CNN', 'Python'],
    summary:
      'Developed a deep learning approach to identify epileptic seizure activity from EEG brainwave signals using CNN-based models to assist medical professionals in clinical assessment.',
    highlights: [
      'Developed a deep learning approach to identify epileptic seizure activity from EEG brainwave signals.',
      'Applied CNN-based models that learn patterns directly from EEG data.',
      'Aimed at supporting efficient seizure detection to assist medical professionals in clinical assessment.',
    ],
    datasets: ['EEG Brainwave Signal Data'],
    architecture: [
      'EEG Brainwave Signal Preprocessing in Python',
      'Convolutional Neural Network (CNN) Pattern Extraction',
      'Seizure Activity Classification for Clinical Assessment Support',
    ],
    githubUrl: null,
    liveUrl: null,
  },
];

export const EXPERIENCES_DATA = [
  {
    id: 'techvolt',
    role: 'UI/UX Design Intern',
    company: 'Techvolt',
    duration: 'June 2025 – July 2025',
    badge: 'UI/UX Design',
    responsibilities: [
      'Worked on UI/UX projects focused on improving user experience.',
      'Used Figma for interface design and prototyping.',
    ],
    tools: ['Figma', 'User Interface Design', 'Prototyping'],
  },
  {
    id: 'rinex',
    role: 'Artificial Intelligence Intern',
    company: 'Rinex',
    duration: 'January 2024 – March 2024',
    badge: 'Artificial Intelligence',
    responsibilities: [
      'Trained a classification model using Python and scikit-learn.',
      'Completed an AI internship covering Python and neural network basics.',
    ],
    tools: ['Python', 'Scikit-learn', 'Neural Network Basics'],
  },
];

export const CERTIFICATIONS_DATA = [
  {
    id: 'ibm-ai',
    title: 'Artificial Intelligence',
    credentialTitle: 'Getting Started with Artificial Intelligence',
    issuer: 'IBM SkillsBuild',
    date: 'February 2026',
    issuedDate: 'Feb 02, 2026',
    duration: null,
    category: 'Artificial Intelligence',
    accent: 'from-emerald-500 to-teal-500',
    certificateUrl: '/certificates/IBM_SkillsBuild_Artificial_Intelligence.pdf',
    certificateFileName: 'Shivaganesh_A_IBM_Artificial_Intelligence.pdf',
    verifyUrl: 'https://www.credly.com/badges/f7948b09-e5b4-4b3e-aa65-8c600bc7f781',
  },
  {
    id: 'aws-cloud',
    title: 'AWS Academy Graduate – Cloud Architecting',
    credentialTitle: 'AWS Academy Graduate - Cloud Architecting - Training Badge',
    issuer: 'AWS Academy',
    date: 'December 2025',
    issuedDate: 'Dec 29, 2025',
    duration: '60 Hours',
    category: 'Cloud Architecture',
    accent: 'from-amber-500 to-orange-500',
    certificateUrl: '/certificates/AWS_Academy_Cloud_Architecting.pdf',
    certificateFileName: 'Shivaganesh_A_AWS_Cloud_Architecting.pdf',
    verifyUrl: 'https://www.credly.com/go/IYoDEZzw',
  },
  {
    id: 'infosys-python',
    title: 'Python',
    credentialTitle: 'Basics of Python',
    issuer: 'Infosys',
    date: 'May 2025',
    issuedDate: 'May 14, 2025',
    duration: null,
    category: 'Programming',
    accent: 'from-teal-500 to-cyan-500',
    certificateUrl: '/certificates/Infosys_Basics_of_Python.pdf',
    certificateFileName: 'Shivaganesh_A_Infosys_Basics_of_Python.pdf',
    verifyUrl: 'https://verify.onwingspan.com',
  },
  {
    id: 'novitech-react',
    title: 'React JS',
    credentialTitle: null,
    issuer: 'NoviTech',
    date: 'September 2024',
    issuedDate: null,
    duration: null,
    category: 'Frontend Development',
    accent: 'from-emerald-500 to-amber-500',
    certificateUrl: null,
    certificateFileName: null,
    verifyUrl: null,
  },
  {
    id: 'illuminate-entrepreneurship',
    title: 'Entrepreneurship Workshop',
    credentialTitle: null,
    issuer: 'Illuminate',
    date: 'December 2023',
    issuedDate: null,
    duration: null,
    category: 'Entrepreneurship',
    accent: 'from-amber-500 to-rose-500',
    certificateUrl: null,
    certificateFileName: null,
    verifyUrl: null,
  },
];

export const EXTRA_CURRICULAR_DATA = [
  {
    id: 'sports',
    title: 'Sports',
    description:
      'Active participation in athletic events and competitive team sports, cultivating discipline, resilience, and focus.',
    tag: 'Athletics & Fitness',
  },
  {
    id: 'football',
    title: 'Football',
    description:
      'Team-oriented football player developing real-time tactical coordination, communication, and endurance on the pitch.',
    tag: 'Team Sport',
  },
];
