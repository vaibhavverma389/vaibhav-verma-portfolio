/**
 * Certifications Data
 * Single array/JSON source of truth for Cognizant Skillspring Certifications.
 * To attach a certificate later, put the PDF into /public/files/
 * and set certificateUrl to its path (e.g., "/files/Foundations_of_Modern_AI.pdf")
 * or provide an external verification URL.
 */
export const CERTIFICATIONS_DATA = [
  // Group 1: AI & Generative AI
  {
    id: 'ai-foundations',
    title: 'Foundations of Modern AI',
    issuer: 'Cognizant Skillspring',
    date: 'July 13, 2026',
    group: 'AI & Generative AI',
    certificateUrl: '',
    skills: ['AI Foundations', 'Neural Networks', 'Machine Learning Concepts'],
  },
  {
    id: 'gen-ai-fundamentals',
    title: 'Fundamentals of Generative AI',
    issuer: 'Cognizant Skillspring',
    date: 'July 9, 2026',
    group: 'AI & Generative AI',
    certificateUrl: '',
    skills: ['Generative AI', 'Large Language Models', 'Transformer Architectures'],
  },
  {
    id: 'agentic-ai-intro',
    title: 'Introduction to Agentic AI',
    issuer: 'Cognizant Skillspring',
    date: 'July 7, 2026',
    group: 'AI & Generative AI',
    certificateUrl: '',
    skills: ['Autonomous Agents', 'Tool Calling', 'Planning & Reasoning'],
  },
  {
    id: 'prompt-eng-foundation',
    title: 'Prompt Engineering Foundation',
    issuer: 'Cognizant Skillspring',
    date: 'July 23, 2026',
    group: 'AI & Generative AI',
    certificateUrl: '',
    skills: ['Prompt Engineering', 'Few-Shot Learning', 'Chain-of-Thought'],
  },

  // Group 2: Development & Testing
  {
    id: 'frontend-react-engineer',
    title: 'Frontend React Engineer',
    issuer: 'Cognizant Skillspring',
    date: 'July 22, 2026',
    group: 'Development & Testing',
    certificateUrl: '',
    skills: ['React.js', 'Component Architecture', 'Hooks & State Management'],
  },
  {
    id: 'github-copilot-fundamentals',
    title: 'GitHub Copilot Fundamentals Virtual Training',
    issuer: 'Cognizant Skillspring',
    date: 'July 10, 2026',
    group: 'Development & Testing',
    certificateUrl: '',
    skills: ['AI-Assisted Coding', 'GitHub Copilot', 'Test Generation'],
  },
  {
    id: 'selenium-interactive',
    title: 'Selenium Interactive Course',
    issuer: 'Cognizant Skillspring',
    date: 'July 24, 2026',
    group: 'Development & Testing',
    certificateUrl: '',
    skills: ['Automated Testing', 'Selenium WebDriver', 'End-to-End Testing'],
  },

  // Group 3: Methodology
  {
    id: 'itpm-agile-intro',
    title: 'ITPM – Introduction to Agile',
    issuer: 'Cognizant Skillspring',
    date: 'July 8, 2026',
    group: 'Methodology',
    certificateUrl: '',
    skills: ['Agile Methodologies', 'Scrum & Sprints', 'Project Lifecycle Management'],
  },
];
