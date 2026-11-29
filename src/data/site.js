// Centralized source of truth for portfolio data
// Sourced directly from Vaibhav Verma's latest resume and verified projects

export const PERSONAL_INFO = {
  name: 'Vaibhav Verma',
  shortName: 'Vaibhav',
  role: 'Software Development Engineer',
  roles: ['Software Development Engineer', 'Full Stack Developer', 'MERN Stack Developer', 'Backend Developer'],
  headline: 'Software Development Engineer | Full Stack Developer | MERN Stack | REST APIs | Python',
  summary: 'B.Tech Computer Science student graduating in June 2027, specializing in scalable full-stack applications, secure backend development, REST APIs, database optimization, payment integration, and AI-powered software solutions.',
  aboutBio: `I am a B.Tech Computer Science student at GLA University, Mathura (graduating in June 2027), specializing in full-stack MERN development, backend architecture, and RESTful API development.

I architect and deploy production web systems with stateless JWT authentication, role-based access control (RBAC), and fraud-resistant Razorpay payment gateway integration using server-side HMAC-SHA256 signature verification. In database engineering, I design concurrency-safe MongoDB operations utilizing atomic updates ($push, $inc, $pull) to eliminate race conditions and double-booking, and optimize query latency by approximately 25% to 30% through index design and pipeline restructuring.

I also integrate AI capabilities using the Google Gemini API with deterministic fallback heuristics (Python micro-processes) for high-availability production environments. Grounded in strong computer science fundamentals, data structures, and algorithms (374+ LeetCode problems solved), I adhere to disciplined software development practices and scalable cloud deployment workflows.`,
  location: 'Ayodhya, India',
  email: 'vaibhav.verma.sde@gmail.com',
  phone: '+91 7985589506',
  graduationDate: 'June 2027',
  availability: 'Open to SDE Internships | Available for Full-Time Roles from June 2027',
  university: 'GLA University, Mathura',
  degree: 'B.Tech in Computer Science',
};

export const SOCIAL_LINKS = {
  github: 'https://github.com/vaibhavverma389',
  linkedin: 'https://linkedin.com/in/vaibhavverma389',
  leetcode: 'https://leetcode.com/vaibhavverma389',
  email: 'mailto:vaibhav.verma.sde@gmail.com',
  portfolio: 'https://vaibhav-verma-portfolio.netlify.app',
};

export const RESUME_PATH = '/files/Vaibhav_Verma_FullStack_SDE_Resume.pdf';
export const RESUME_NAME = 'Vaibhav_Verma_FullStack_SDE_Resume.pdf';
export const RESUME_FALLBACK_PATH = '/files/Vaibhav_Verma_Resume_SDE.pdf';

export const LEETCODE_COUNT = 374;
export const LEETCODE_SOLVED = `${LEETCODE_COUNT}+`;
export const PROJECT_COUNT = 6;
export const PROJECTS_SHIPPED = `${PROJECT_COUNT}+`;
export const SITE_URL = 'https://vaibhav-verma-portfolio.netlify.app';

export const HERO_HIGHLIGHTS = [
  { icon: 'fa-code', text: '374+ LeetCode Problems Solved' },
  { icon: 'fa-folder-open', text: '6+ Production Projects' },
  { icon: 'fa-gauge-high', text: 'Up to ~30% API Latency Reduction' },
  { icon: 'fa-layer-group', text: 'MERN Stack Development' },
  { icon: 'fa-shield-halved', text: 'Secure Authentication & Authorization' },
  { icon: 'fa-brain', text: 'AI-Powered Applications' },
  { icon: 'fa-briefcase', text: 'Open to SDE Internships' },
  { icon: 'fa-calendar-check', text: 'Available for Full-Time Roles from June 2027' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    icon: 'fa-code',
    description: 'Core languages for systems, scripting, and backend development',
    skills: [
      { name: 'Java', level: 'Core' },
      { name: 'JavaScript (ES6+)', level: 'Advanced' },
      { name: 'Python', level: 'Intermediate' },
      { name: 'SQL', level: 'Intermediate' },
    ],
  },
  {
    id: 'frontend-development',
    title: 'Frontend Development',
    icon: 'fa-laptop-code',
    description: 'Component architecture, responsive layouts, and modern UI toolkits',
    skills: [
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'React.js' },
      { name: 'Next.js' },
      { name: 'Vite' },
      { name: 'React Router' },
      { name: 'Material-UI' },
      { name: 'Axios' },
      { name: 'Responsive Web Design' },
      { name: 'Tailwind CSS' },
      { name: 'Bootstrap' },
    ],
  },
  {
    id: 'backend-development',
    title: 'Backend Development',
    icon: 'fa-server',
    description: 'RESTful architectures, asynchronous middleware, and server workflows',
    skills: [
      { name: 'Node.js' },
      { name: 'Express.js' },
      { name: 'FastAPI' },
      { name: 'REST API Development' },
      { name: 'Middleware and Routing' },
      { name: 'Error Handling' },
      { name: 'Multer' },
      { name: 'Passport.js' },
    ],
  },
  {
    id: 'security-authentication',
    title: 'Security & Authentication',
    icon: 'fa-shield-halved',
    description: 'Identity verification, tokenization, cryptographic hashing, and access control',
    skills: [
      { name: 'JSON Web Tokens (JWT)' },
      { name: 'Bcrypt' },
      { name: 'Role-Based Access Control (RBAC)' },
      { name: 'HMAC-SHA256 Signature Verification' },
      { name: 'Authentication and Authorization' },
      { name: 'Secure API Development' },
    ],
  },
  {
    id: 'database-technologies',
    title: 'Database Technologies',
    icon: 'fa-database',
    description: 'Schema modeling, index planning, and atomic transactional operations',
    skills: [
      { name: 'MongoDB' },
      { name: 'MongoDB Atlas' },
      { name: 'SQL' },
      { name: 'DBMS' },
      { name: 'Database Indexing' },
      { name: 'Query Optimization' },
      { name: 'Atomic Database Operations' },
      { name: 'Data Modeling' },
    ],
  },
  {
    id: 'apis-integrations',
    title: 'APIs & Integrations',
    icon: 'fa-network-wired',
    description: 'Payment gateways, AI endpoints, and asset CDN pipelines',
    skills: [
      { name: 'Razorpay API' },
      { name: 'Google Gemini API' },
      { name: 'ImageKit CDN' },
      { name: 'Payment Gateway Integration' },
      { name: 'Third-Party API Integration' },
    ],
  },
  {
    id: 'cloud-developer-tools',
    title: 'Cloud & Developer Tools',
    icon: 'fa-cloud',
    description: 'Cloud infrastructure, version control, API testing, and automation',
    skills: [
      { name: 'AWS EC2' },
      { name: 'AWS S3' },
      { name: 'AWS IAM Basics' },
      { name: 'Vercel' },
      { name: 'Render' },
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Postman' },
      { name: 'VS Code' },
      { name: 'Selenium' },
      { name: 'GitHub Copilot' },
    ],
  },
  {
    id: 'cs-fundamentals',
    title: 'Computer Science Fundamentals',
    icon: 'fa-book-bookmark',
    description: 'Theoretical foundations, systems engineering, and AI paradigms',
    skills: [
      { name: 'Data Structures and Algorithms' },
      { name: 'Object-Oriented Programming' },
      { name: 'Operating Systems' },
      { name: 'Database Management Systems' },
      { name: 'System Design Basics' },
      { name: 'Agile Methodology' },
      { name: 'Prompt Engineering' },
      { name: 'Generative AI Fundamentals' },
      { name: 'Agentic AI Fundamentals' },
    ],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'digital-mandi',
    name: 'Digital Mandi – Smart Agriculture Marketplace',
    tagline: 'Agritech Marketplace with AI Grading & Real-Time Bidding',
    duration: 'March 2026 – April 2026',
    status: 'Production / Deployed',
    performanceHighlight: '~25% API Performance Improvement',
    highlights: ['~25% Faster API Responses', 'AI Quality Grading (A/B/C)', 'Privacy-Preserving Contact Masking'],
    techStack: [
      'React 19',
      'Vite',
      'Node.js',
      'Express 5',
      'MongoDB',
      'Python',
      'Google Gemini API',
      'ImageKit CDN',
      'Multer',
      'JWT',
    ],
    description:
      'Full-stack agricultural marketplace built and deployed on Vercel that enables verified farmers to trade crops directly with commercial buyers, eliminating intermediaries and establishing transparent market pricing.',
    keyFeatures: [
      'Full-stack agricultural marketplace connecting verified farmers and commercial buyers directly.',
      'Direct crop trading without intermediaries for transparent price discovery.',
      'AI-powered crop quality grading (Grade A / B / C) and price forecasting via Google Gemini API.',
      'Python-based deterministic fallback mechanism guaranteeing continuous operation during AI API rate-limits or network outages.',
      'Stateless JWT authentication and granular Role-Based Access Control (RBAC) for Farmers, Traders, and Admins.',
      'Privacy-preserving contact information masking that protects farmer phone/address until a bid is formally accepted.',
      'End-to-end bidding pipeline with automatic state transitions (sold, pending, rejected) across competing bids.',
      'In-memory file uploads with Multer buffers streamed directly to ImageKit CDN.',
      'MongoDB indexing on compound query fields reducing response time by approximately 25%.',
    ],
    engineeringChallenges: [
      'Resilient AI Integration: Preventing user transactions from failing when third-party Gemini API encounters quota limits or transient network delays.',
      'Data Privacy in Open Marketplaces: Masking sensitive farmer contact details while still enabling active competitive bidding.',
      'Concurrent Bidding State Transitions: Ensuring competing bids transition synchronously to sold or rejected without race conditions.',
    ],
    technicalImplementation:
      'Engineered an Express 5 and Node.js backend utilizing stateless JWT headers and custom RBAC middleware. Automated crop assessment connects to Google Gemini API with prompt-engineered schema output; in case of API failure, a Python micro-process executes deterministic heuristics based on moisture, grain size, and historical regional pricing. Multer handles image memory buffers which stream directly to ImageKit CDN. Compound indexes on listing categories, price, and active bids reduced endpoint latency by ~25%.',
    securityFeatures: [
      'Stateless JWT authentication with cryptographically signed tokens.',
      'Granular Role-Based Access Control (Farmer, Trader, Administrator).',
      'Privacy-preserving phone & contact masking prior to bid acceptance.',
      'Strict input sanitization and in-memory buffer validation to prevent disk-write vulnerabilities.',
    ],
    liveDemo: 'https://digital-mandi-vaibhav.vercel.app/',
    github: 'https://github.com/vaibhavverma389/digital-mandi',
    architecture: {
      type: 'Client-Server Micro-Architecture with AI Fallback Engine',
      frontend: 'React 19 + Vite SPA hosted on Vercel',
      backend: 'Node.js + Express 5 REST API with JWT Auth Middleware',
      aiEngine: 'Google Gemini API + Deterministic Python Fallback Worker',
      storage: 'MongoDB with Compound Indexes + ImageKit CDN for media',
    },
  },
  {
    id: 'smart-bus-booking',
    name: 'Smart Bus Booking System',
    tagline: 'High-Concurrency Reservation Platform with Secure Payments',
    duration: 'July 2025 – November 2025',
    status: 'Production / Deployed',
    performanceHighlight: '~30% Lower API Latency & Concurrency-Safe Operations',
    highlights: ['~30% Lower API Latency', 'Concurrency-Safe Booking ($push, $pull, $inc)', 'HMAC-SHA256 Fraud Resistance'],
    techStack: [
      'React 18',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Material-UI',
      'JWT',
      'Bcrypt',
      'Razorpay',
      'Axios',
      'React Router v6',
    ],
    description:
      'Comprehensive MERN bus reservation platform featuring real-time interactive seat selection, server-side Razorpay payment verification with HMAC-SHA256 signatures, and concurrency-safe database operations that eliminate double-booking.',
    keyFeatures: [
      'Full-stack MERN bus reservation platform with real-time seat selection engine.',
      'Razorpay payment gateway integration with server-side HMAC-SHA256 signature verification for fraud-resistant checkout.',
      'Concurrency-safe booking operations using atomic MongoDB operators ($push, $inc, $pull) preventing double-booking under concurrent user requests.',
      'Automatic seat restoration and transaction rollback upon cancellation or payment failure.',
      'JWT and Bcrypt authentication with RBAC middleware securing administrative endpoints.',
      'Comprehensive admin portal for fleet scheduling, route configuration, booking oversight, and user role management.',
      'Responsive SPA built with React Router v6, Material-UI, and Axios request/response interceptors for automatic bearer-token management.',
      'Optimized MongoDB Atlas indexing reducing query execution latency by approximately 30%.',
    ],
    engineeringChallenges: [
      'Double-Booking Prevention: Handling simultaneous seat reservation attempts from concurrent users without heavy locking overhead.',
      'Payment Fraud Mitigation: Preventing client-side payload tampering and spoofed transaction webhooks.',
      'Client Token Management: Ensuring bearer tokens are seamlessly attached to all protected API calls with automatic session expiry handling.',
    ],
    technicalImplementation:
      'Engineered atomic seat allocation using MongoDB conditional query filters and atomic operators ($inc for seat counts, $push for passenger manifests, $pull for cancellations). Integrated Razorpay payment workflow where checkout generates an order ID server-side, and on client completion, the server calculates cryptographic HMAC-SHA256 using the secret key to verify the signature before seat confirmation. Axios interceptors attach JWT tokens dynamically and handle 401 unauthenticated redirects.',
    securityFeatures: [
      'Server-side HMAC-SHA256 payment signature verification against Razorpay secret keys.',
      'Bcrypt salted hashing (10 salt rounds) for user credential protection.',
      'JWT authentication with expiration enforcement.',
      'Role-based route guards restricting fleet creation and schedule mutation to admins.',
    ],
    liveDemo: 'https://bus-bookings-project.vercel.app',
    github: 'https://github.com/vaibhavverma389/bus_bookings',
    architecture: {
      type: 'MERN Transactional Architecture with Atomic Concurrency Control',
      frontend: 'React 18 + Material-UI + React Router v6 SPA',
      backend: 'Node.js + Express.js REST API with Axios Interceptors',
      payment: 'Razorpay Gateway with Server-Side HMAC-SHA256 Verification',
      database: 'MongoDB Atlas with Atomic Update Operators ($push, $inc, $pull)',
    },
  },
  {
    id: 'student-portal',
    name: 'Secure Student Portal & Admin Analytics System',
    tagline: 'Multi-Role Academic Management with Observability & Real-Time Tracking',
    duration: 'January 2026 – March 2026',
    status: 'Production / Deployed',
    performanceHighlight: 'Optimized MongoDB Indexing & Structured Observability',
    highlights: ['Multi-Role RBAC (Passport.js)', 'Real-Time Admin Analytics Module', 'Structured Application Logging'],
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'Passport.js', 'EJS'],
    description:
      'Enterprise-grade academic management system featuring multi-role authentication via Passport.js, centralized student dashboards with real-time activity tracking, and an administrative analytics engine with query-optimized data retrieval.',
    keyFeatures: [
      'Secure multi-role authentication and Role-Based Access Control (RBAC) powered by Passport.js.',
      'Centralized student dashboard supporting academic resource tracking and document management.',
      'Administrative analytics dashboard providing real-time metrics on student participation and platform usage.',
      'Real-time analytics module displaying student activity timelines and submissions.',
      'MongoDB indexing and query optimization providing fast lookups across large student registries.',
      'Optimized modular routing architecture separating student, admin, and authentication controllers.',
      'Application logging and production observability for request tracing and error tracking.',
      'Notification management subsystem for announcements and academic deadlines.',
    ],
    engineeringChallenges: [
      'Session & Role Segregation: Ensuring zero privilege escalation between general student views and administrative analytics.',
      'Observability: Implementing structured error and request logging to diagnose production anomalies without degrading throughput.',
      'Complex Query Latency: Aggregating analytics metrics across multiple student collections efficiently.',
    ],
    technicalImplementation:
      'Configured Passport.js local strategy with secure session serialization and middleware role checks. Modeled MongoDB schemas with indexes on student IDs, timestamps, and course codes. Built real-time admin analytics aggregation pipelines to summarize student activity streams without blocking the Node.js event loop. Structured Winston/Morgan logging records request metrics for production observability.',
    securityFeatures: [
      'Passport.js session-based authentication with tamper-resistant cookies.',
      'Strict RBAC middleware denying unauthorized access to administrative metrics.',
      'Sanitized form inputs to protect against NoSQL injection and XSS.',
      'Centralized error-handling middleware preventing stack trace disclosure in production.',
    ],
    liveDemo: 'https://studifyo.vercel.app',
    github: 'https://github.com/vaibhavverma389/nptel-assignment-help',
    architecture: {
      type: 'Modular MVC Web Application with Analytics Pipeline',
      frontend: 'EJS Dynamic Server-Rendered Views with Responsive CSS',
      backend: 'Node.js + Express.js with Passport.js Authentication Engine',
      database: 'MongoDB with Compound Indexing & Aggregation Pipelines',
      observability: 'Structured Logging & Production Request Tracing',
    },
  },
];

export const ADDITIONAL_PROJECTS = [
  {
    id: 'link-shortener',
    name: 'Dynamic Link Shortener & Analytics Dashboard',
    tagline: 'High-Performance URL Shortening with Real-Time Analytics & SVG QR Codes',
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Vite', 'CSS'],
    description:
      'Full-stack URL shortening web platform featuring a glassmorphic user interface, custom URL alias creation, real-time click tracking, dynamic SVG QR code generation with download support, and instant redirection.',
    keyFeatures: [
      'Custom alias support and dynamic short URL generation via RESTful APIs.',
      'Real-time click tracking and analytics dashboard recording visit counts and referrers.',
      'Dynamic SVG QR code generator with one-click download for print and digital sharing.',
      'Responsive dark-theme glassmorphic interface with interactive toast feedback.',
    ],
    liveDemo: 'https://linkshortner-vaibhav.vercel.app/',
    github: 'https://github.com/vaibhavverma389/Linkshortner',
  },
  {
    id: 'student-management',
    name: 'Student Management System',
    tagline: 'Full CRUD Academic Record Portal with Strict Form Validations',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    description:
      'Responsive academic record management web application supporting comprehensive CRUD operations, department-level filtering, minimum marks thresholds, and strict unique roll number validation.',
    keyFeatures: [
      'Complete CRUD operations: add, view, update, and remove student records.',
      'Department-level filtering and minimum mark boundary queries.',
      'Unique roll number validation and numerical range enforcement on user inputs.',
      'Clean, structured data table view styled with responsive Bootstrap components.',
    ],
    liveDemo: 'https://student-management-system-vaibhav.vercel.app/',
    github: 'https://github.com/vaibhavverma389/student-management-system',
  },
  {
    id: 'ecommerce-analytics',
    name: 'E-Commerce Sales Analytics Dashboard',
    tagline: 'End-to-End Data Pipeline with FastAPI & Interactive React KPIs',
    techStack: ['Python', 'Pandas', 'FastAPI', 'React', 'Recharts'],
    description:
      'Data-driven analytics dashboard processing and visualizing e-commerce transactions using Python, Pandas, and FastAPI backend endpoints consumed by an interactive React Recharts dashboard.',
    keyFeatures: [
      'E-commerce dataset cleaning, anomaly detection, and preprocessing with Python and Pandas.',
      'FastAPI REST endpoints serving dynamic sales, revenue, and customer demographics data.',
      'Interactive KPI cards, sales trends, regional distribution, and payment breakdown charts.',
      'Return rate analytics, product performance rankings, dynamic filtering, and pagination.',
    ],
    liveDemo: 'https://ecommerce-sales-analytics-dashboard-ten.vercel.app',
    github: 'https://github.com/vaibhavverma389/ecommerce-sales-analytics-dashboard',
  },
];

export const LEETCODE_STATS = {
  total: 374,
  totalAvailable: 4128,
  easy: 220,
  easyTotal: 979,
  medium: 139,
  mediumTotal: 2154,
  hard: 15,
  hardTotal: 995,
  attempting: 10,
  skills: {
    advanced: [
      { name: 'Dynamic Programming', count: 38 },
      { name: 'Divide and Conquer', count: 14 },
      { name: 'Backtracking', count: 12 },
      { name: 'Game Theory', count: 3 },
      { name: 'Quickselect', count: 3 },
      { name: 'Trie', count: 3 },
      { name: 'Union-Find', count: 2 },
      { name: 'Monotonic Stack', count: 2 },
    ],
    intermediate: [
      { name: 'Math', count: 114 },
      { name: 'Hash Table', count: 45 },
      { name: 'Bit Manipulation', count: 36 },
    ],
    fundamental: [
      { name: 'Array', count: 195 },
      { name: 'Sorting', count: 50 },
      { name: 'String', count: 48 },
      { name: 'Two Pointers', count: 46 },
      { name: 'Simulation', count: 32 },
      { name: 'Matrix', count: 22 },
      { name: 'Linked List', count: 21 },
      { name: 'Stack', count: 16 },
    ],
  },
};

export const ACHIEVEMENTS = [
  {
    id: 'leetcode-374',
    title: '374+ DSA Problems Solved on LeetCode',
    category: 'Competitive Programming',
    icon: 'fa-code',
    metric: '374+ Solved',
    description:
      'Verified milestone of 374 problems solved (220 Easy, 139 Medium, 15 Hard) across Arrays (195), Dynamic Programming (38), Sorting (50), Two Pointers (46), Hash Tables (45), and Math (114).',
    badge: 'Algorithmic Excellence',
    link: 'https://leetcode.com/vaibhavverma389',
    linkLabel: 'View LeetCode Profile',
  },
  {
    id: 'projects-deployed',
    title: '6 Production Web Applications Shipped',
    category: 'Full-Stack Engineering',
    icon: 'fa-rocket',
    metric: '6 Deployed',
    description:
      'Architected, built, and deployed 6 functional applications covering full-stack MERN architectures, Python data pipelines, REST APIs, and responsive SPAs on Vercel and MongoDB Atlas.',
    badge: 'Production Systems',
    link: '#projects',
    linkLabel: 'Explore Projects',
  },
  {
    id: 'bus-booking-latency',
    title: '~30% API Latency Reduction (Smart Bus Booking)',
    category: 'Backend Optimization',
    icon: 'fa-gauge-high',
    metric: '~30% Lower Latency',
    description:
      'Reduced API latency by approximately 30% through targeted MongoDB compound index creation, query projection restructuring, and eliminating redundant database round-trips.',
    badge: 'Performance Engineering',
  },
  {
    id: 'digital-mandi-latency',
    title: '~25% API Performance Improvement (Digital Mandi)',
    category: 'Database Optimization',
    icon: 'fa-bolt',
    metric: '~25% Faster APIs',
    description:
      'Optimized listing searches, category queries, and bid state lookups by approximately 25% through compound MongoDB indexing and efficient lean document query pipelines.',
    badge: 'Database Performance',
  },
  {
    id: 'concurrency-booking',
    title: 'Concurrency-Safe Booking Architecture',
    category: 'System Architecture',
    icon: 'fa-arrows-split-up-and-left',
    metric: 'Atomic Locking',
    description:
      'Implemented atomic MongoDB updates ($push, $inc, $pull) preventing race conditions and double-booking during high-concurrency seat reservation bursts.',
    badge: 'Concurrency Safety',
  },
  {
    id: 'razorpay-hmac',
    title: 'Fraud-Resistant HMAC-SHA256 Payment Engine',
    category: 'Security & Payments',
    icon: 'fa-shield-halved',
    metric: 'Server-Side Verification',
    description:
      'Integrated Razorpay payment gateway with cryptographic server-side HMAC-SHA256 signature verification to prevent fraudulent or intercepted client transactions.',
    badge: 'Payment Security',
  },
  {
    id: 'ai-crop-grading',
    title: 'AI Crop Grading with Deterministic Fallback',
    category: 'AI & Resilience',
    icon: 'fa-brain',
    metric: 'Dual-Engine Resilience',
    description:
      'Integrated Google Gemini API for automated crop quality grading (A/B/C) and price forecasting with a Python micro-process deterministic fallback ensuring 100% service uptime during API outages.',
    badge: 'Fault-Tolerant AI',
  },
  {
    id: 'cognizant-certs',
    title: '8 Cognizant Skillspring Certifications',
    category: 'Professional Credentials',
    icon: 'fa-certificate',
    metric: '8 Certified',
    description:
      'Completed rigorous industry certifications across Modern AI, Generative AI, Agentic AI, Prompt Engineering, React Engineering, Copilot, Selenium, and Agile Methodology.',
    badge: 'Cognizant Skillspring',
    link: '#certifications',
    linkLabel: 'View Certifications',
  },
  {
    id: 'gdg-amazon-session',
    title: 'GDG Engineering Masterclass with Anshaj Sharma (SDE II, Amazon)',
    category: 'Industry Learning',
    icon: 'fa-chalkboard-user',
    metric: 'Industry Mentorship',
    description:
      'Attended an intensive Google Developer Groups (GDG) technical session led by Anshaj Sharma (Software Development Engineer II at Amazon), gaining practical insights into large-scale system design, code quality standards, and industry engineering best practices.',
    badge: 'GDG Tech Session',
  },
];

export const EDUCATION_DATA = [
  {
    id: 'btech-cs',
    degree: 'B.Tech in Computer Science',
    institution: 'GLA University, Mathura',
    duration: '2023 – Expected June 2027',
    status: 'In Progress',
    highlights: [
      'Core coursework: Data Structures & Algorithms, Object-Oriented Programming, Operating Systems, Database Management Systems, System Design Basics.',
      'Active developer focusing on full-stack MERN development, distributed REST APIs, and algorithmic problem-solving.',
    ],
  },
  {
    id: 'diploma-ee',
    degree: 'Diploma in Electrical Engineering',
    institution: 'Government Polytechnic, Ayodhya',
    duration: '2020 – September 2023',
    status: 'Completed',
    highlights: [
      'Strong analytical foundation in circuit theory, embedded hardware fundamentals, and mathematical problem-solving.',
      'Transitioned to software engineering with top academic standing and lateral entry into computer science.',
    ],
  },
  {
    id: 'intermediate-12',
    degree: 'Intermediate (Class XII)',
    institution: 'Diamond Inter College, Ayodhya',
    duration: 'Completed June 2020',
    status: 'Completed',
    highlights: [
      'Focused on Physics, Chemistry, and Mathematics (PCM).',
      'Developed strong foundational analytical and problem-solving abilities.',
    ],
  },
  {
    id: 'high-school-10',
    degree: 'High School (Class X)',
    institution: 'Diamond Inter College, Ayodhya',
    duration: 'Completed April 2018',
    status: 'Completed',
    highlights: [
      'Completed secondary education with strong fundamentals in Science and Mathematics.',
    ],
  },
];

export const DSA_TOPICS = [
  { name: 'Arrays and Strings', desc: 'Sliding window, prefix sums, two pointers & in-place mutation' },
  { name: 'Binary Search', desc: 'Search on answer, predicate functions & boundary convergence' },
  { name: 'Linked Lists', desc: 'Fast & slow pointers, in-place reversal & cycle detection' },
  { name: 'Two Pointers', desc: 'Symmetric inward traversal, partitioning & target sum matches' },
  { name: 'Sliding Window', desc: 'Dynamic size windows, frequency tables & monotonic queues' },
  { name: 'Hashing', desc: 'Hash maps, collision resolution, frequency indexing & caching' },
  { name: 'Recursion', desc: 'Divide & conquer, state backtracking & recursive call trees' },
  { name: 'Trees and Graphs', desc: 'DFS, BFS, Binary Search Trees, LCA, topological sorting & cycle checks' },
  { name: 'Dynamic Programming', desc: 'Memoization, 1D/2D tabulation & optimal substructure decomposition' },
  { name: 'Greedy Algorithms', desc: 'Interval scheduling, locally optimal choices & fractional optimization' },
  { name: 'Stacks and Queues', desc: 'Monotonic stacks, circular queues, syntax parsing & bracket evaluation' },
  { name: 'Time and Space Complexity', desc: 'Asymptotic analysis, worst-case Big-O bounds & auxiliary memory trade-offs' },
];

export const AI_TOOLS_DATA = {
  headline: 'AI-Assisted Software Development',
  subheading: 'Accelerating Engineering Velocity with Disciplined Human Verification',
  description:
    'I integrate frontier AI developer tools into my engineering workflow to accelerate boilerplate construction, debug edge cases, and explore architecture patterns. While AI elevates implementation speed, core system architecture, data security, cryptographic validations, and algorithmic complexity remain strictly developer-controlled.',
  useCases: [
    { title: 'Code Debugging', desc: 'Rapidly diagnosing syntax, runtime exceptions, and stack traces' },
    { title: 'Code Refactoring', desc: 'Restructuring legacy functions for modularity, readability, and performance' },
    { title: 'Technical Documentation', desc: 'Generating comprehensive API specifications, schemas, and markdown docs' },
    { title: 'Test-Case Generation', desc: 'Formulating rigorous unit test boundary cases and synthetic mocks' },
    { title: 'Architecture Exploration', desc: 'Evaluating trade-offs between microservices, monoliths, and caching layers' },
    { title: 'Productivity Improvement', desc: 'Eliminating repetitive boilerplate and speeding up scaffolding phases' },
    { title: 'Security Reviews', desc: 'Scanning for sanitization oversights, missing rate-limits, and input vulnerabilities' },
  ],
  tools: [
    { name: 'ChatGPT', provider: 'OpenAI', role: 'Architecture brainstorming & reasoning', icon: 'fa-comments' },
    { name: 'Claude', provider: 'Anthropic', role: 'In-depth code reviews & refactoring', icon: 'fa-brain' },
    { name: 'Google Gemini', provider: 'Google', role: 'Multimodal analysis & API integrations', icon: 'fa-robot' },
    { name: 'GitHub Copilot', provider: 'GitHub', role: 'Inline autocomplete & unit testing', icon: 'fa-code' },
    { name: 'OpenAI Codex', provider: 'OpenAI', role: 'Algorithmic logic scaffolding', icon: 'fa-terminal' },
    { name: 'Antigravity', provider: 'Google DeepMind', role: 'Agentic workflows & system orchestration', icon: 'fa-bolt' },
  ],
};
