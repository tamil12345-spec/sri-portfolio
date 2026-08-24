// ─── T. Sri Tamilarasi — Real Resume Data ────────────────

export const PERSON = {
  name: 'T. Sri Tamilarasi',
  title: 'MERN Stack Developer',
  subtitle: 'Fresher · GUVI Certified — IIT Madras Research Park',
  summary: 'MERN Stack Developer certified by GUVI (IIT Madras Research Park). Proficient in React.js, Node.js, Express.js, and MongoDB, with hands-on experience building 6+ full-stack projects covering authentication, REST APIs, and responsive UI. Strong analytical mindset from a B.Sc. background, seeking an entry-level developer role to build scalable, user-focused web applications.',
  phone: '+91 97905 37024',
  email: 'tamilarasi3086@gmail.com',
  github: 'github.com/tamilarasi',
  githubUrl: 'https://github.com/tamil12345-spec',
  linkedin: 'linkedin.com/in/tamilarasi',
  linkedinUrl: 'https://www.linkedin.com/in/sritamilarasi-thangarasu-a4198a423',
  location: 'Nambiyur, Erode, Tamil Nadu',
  resumeUrl: '/T_SriTamilarasi_Resume.pdf',
};

export const SKILLS = [
  {
    category: 'Frontend',
    color: '#42b883',
    items: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'React Hooks', 'React Router','Redux'],
  },
  {
    category: 'Backend',
    color: '#60a5fa',
    items: ['Node.js', 'Express.js', 'REST API Design', 'JWT Authentication', 'bcrypt'],
  },
  {
    category: 'Database',
    color: '#a78bfa',
    items: ['MongoDB', 'Mongoose ODM','MySQL', 'CRUD Operations'],
  },
  {
    category: 'Tools',
    color: '#fb923c',
    items: ['Git', 'GitHub', 'VS Code', 'Postman', 'npm'],
  },
  {
    category: 'Concepts',
    color: '#f472b6',
    items: ['Responsive Design', 'Component Architecture', 'API Integration', 'Session Management'],
  },
];

export const PROJECTS = [
  {
    id: 'food-delivery',
    title: 'Online Food Delivery System',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    bullets: [
      'Developed a full-stack food ordering application using the MERN stack',
      'Implemented JWT-based user authentication and authorization',
      'Built restaurant, menu, cart, and order management features',
    ],
    github: 'https://github.com/tamil12345-spec/foodie',
    link: 'https://splendorous-cat-9f9c5f.netlify.app/',
  },
  {
    id: 'password-reset',
    title: 'Password Reset Flow',
    stack: ['React.js', 'Node.js', 'MongoDB'],
    bullets: [
      'Developed a secure password reset system with email verification',
      'Implemented JWT/token-based password reset functionality',
      'Used bcrypt for secure password hashing',
    ],
     github: 'https://github.com/tamil12345-spec/auth-frontend',
    link: 'https://strong-bonbon-2772bc.netlify.app/login',
  },

  {
  id: 'tour-app',
    title: 'Tour Booking App',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    bullets: [
      'Built a full-stack tour booking platform with the MERN stack, including tour listings, bookings, and reviews',
      'Implemented JWT-based authentication with bcrypt password hashing and protected/admin routes',
      'Developed an admin dashboard for managing tours and a booking/payment flow for users',
    ],
    github: 'https://github.com/tamil12345-spec/tour-frontend',
    link: 'https://harmonious-meringue-959647.netlify.app/',
  },
   {
    id: 'movie-search',
    title: 'Movie Searching App',
    stack: ['React.js', 'React Router', 'Redux Toolkit', 'OMDb API'],
    bullets: [
      'Built a full-featured movie search app using React and Redux Toolkit for state management',
      'Integrated the OMDb API with search, type-based filtering, pagination, and a detailed movie view',
      'Implemented a favorites system with Redux and localStorage persistence, plus error handling for failed requests',
    ],
     github: 'https://github.com/tamil12345-spec/movies2',
    link: 'https://idyllic-malasada-70142e.netlify.app/',
  },
];

export const EDUCATION = [
  {
    degree: 'B.Sc.',
    institution: 'Vivekanandha Arts & Science College, Sankagiri',
    year: '2024',
  },
  {
    degree: 'HSC (12th)',
    institution: 'Govt. Model Hr. Sec. School, Nambiyur',
    year: '2021',
  },
  {
    degree: 'SSLC (10th)',
    institution: 'Govt. Model Hr. Sec. School, Nambiyur',
    year: '2019',
  },
];

// Plural array — supports one certificate today, more later without changing App.jsx
export const CERTIFICATIONS = [
  {
    title: 'MERN Stack Developer — Full Stack Web Development',
    issuer: 'GUVI · IIT Madras Research Park, Chennai',
    year: '2025',
    credentialUrl: 'https://v2.zenclass.in/certificateDownload/eYRWgwGw7utcKirZ',
  },
];

export const STRENGTHS = ['Quick Learner', 'Problem Solver', 'Team Player', 'Attention to Detail'];
export const LANGUAGES = ['Tamil', 'English'];