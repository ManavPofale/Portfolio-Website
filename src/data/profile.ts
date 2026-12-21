export const profile = {
  name: 'Manav Pofale',
  fullName: 'Manav Bharat Pofale',
  role: 'Software engineering · AI / ML',
  location: 'Vadodara, Gujarat, India',
  education: 'B.Tech Computer Science & Engineering (AI/ML)',
  university: 'Parul University',
  graduation: '2028',
  cgpa: '7.70 / 10',
  email: 'manavpofale@gmail.com',
  phone: '+91 6355504327',
  github: 'https://github.com/ManavPofale',
  linkedin: 'https://www.linkedin.com/in/manav-pofale-abb6b9392/',
  codolio: 'https://codolio.com/profile/ManavPofale',
}

export const projects = [
  {
    title: 'ModelVault',
    index: '01',
    kind: 'AI security · anomaly detection',
    description: 'A security monitoring prototype for investigating suspicious access to machine learning models from cloud and model access logs.',
    detail: 'The system ingests cloud and model-access activity, reconciles timestamps, scores events with an Isolation Forest, correlates identity timelines and assesses model-weight exfiltration risk. The resume reports processing 1,000 security events in about 11.5 seconds, writing 41 pytest tests and setting up a five-stage GitHub Actions pipeline. The README lists screenshots as future additions, so this card shows a system overview instead of a product screenshot.',
    stack: ['Python', 'FastAPI', 'Isolation Forest', 'React', 'PostgreSQL', 'Docker', 'Terraform'],
    url: 'https://github.com/ManavPofale/ModelVault-',
    type: 'model',
    facts: [
      { value: '1,000', label: 'events / ~11.5 sec' },
      { value: '41', label: 'pytest tests' },
      { value: '05', label: 'pipeline stages' },
    ],
  },
  {
    title: 'Reconciliation Engine',
    index: '02',
    kind: 'Backend · event processing',
    description: 'A Node.js, Express and MongoDB system for reconciling restaurant order events across mobile, web and delivery sources.',
    detail: 'The repository documents idempotent event ingestion, an auditable decision trail and replay support. Its conflict rules prefer a qualifying delivery event within ±10 minutes of a paid event, then apply timestamp and source-priority tie-breaks. The README includes five fixture scenarios for the documented edge cases.',
    stack: ['Node.js', 'Express', 'MongoDB', 'REST APIs', 'Event replay', 'Audit logs'],
    url: 'https://github.com/ManavPofale/Reconciliation_Engine',
    type: 'reconcile',
    facts: [
      { value: '03', label: 'event sources' },
      { value: '±10m', label: 'delivery rule window' },
      { value: '05', label: 'documented fixtures' },
    ],
  },
]

export const experience = [
  {
    role: 'Generalist',
    organization: 'Mercor',
    context: 'Remote · Independent contractor',
    period: 'Oct 2026 — Present',
    details: [
      'Deliver client-assigned tasks remotely by following written briefs and meeting agreed deadlines.',
      'Adapt to different task types and learn unfamiliar topics to meet each assignment’s requirements.',
      'Manage work independently, share clear written updates with the team and client, and follow data privacy requirements.',
    ],
    documents: [] as Array<{ label: string; file: string }>,
  },
  {
    role: 'Full Stack Development Intern',
    organization: 'CodeAlpha',
    context: 'Remote',
    period: 'Jul 10 — Aug 10, 2026',
    details: [
      'Implemented and debugged frontend and backend web application features in JavaScript against real task briefs.',
      'Used Git and GitHub to manage code changes and delivered assigned tasks on schedule.',
      'Worked with fellow interns; a CodeAlpha letter of recommendation noted analytical skills and teamwork.',
    ],
    documents: [
      { label: 'Offer letter', file: 'assets/credentials/codealpha-offer-letter.pdf' },
      { label: 'Internship certificate', file: 'assets/credentials/codealpha-internship-certificate.pdf' },
      { label: 'Letter of recommendation', file: 'assets/credentials/codealpha-letter-of-recommendation.pdf' },
    ],
  },
]

export const achievements = [
  { value: 'Semi-finalist', title: 'Ascend AI Builders Arena', detail: 'myOnsite Healthcare · AI engineering hackathon' },
  { value: 'Top ~7%', title: 'LeetCode Weekly Contest 523', detail: 'Rank 2,712 of 39,000+ participants; also placed 4,275 of 34,000+ in Biweekly Contest 193. Shared in a LinkedIn post.' },
  { value: 'Season 16', title: 'Google Code Vipassana', detail: 'Announced participation in Google’s developer learning initiative on LinkedIn.' },
  { value: '720+', title: 'Coding problems solved', detail: 'LeetCode, GeeksforGeeks, CodeChef, HackerRank and Codeforces' },
  { value: '1,100+', title: 'GitHub contributions', detail: 'Contribution count reported in the supplied resume' },
  { value: 'Completed', title: 'McKinsey.org Forward Program', detail: 'Digital badge issued Dec 10, 2026' },
]

export const codingProfiles = [
  { platform: 'LeetCode', handle: 'CoderrAlgo', metric: '1,652.2 rating', detail: '354 solved · max rating 1,723', url: 'https://leetcode.com/u/CoderrAlgo/' },
  { platform: 'Codeforces', handle: 'mannav', metric: '1,094 rating', detail: 'Max rating 1,178 · 21 solved', url: 'https://codeforces.com/profile/mannav' },
  { platform: 'CodeChef', handle: 'mannav_121', metric: '1,556 rating · 2-star', detail: 'Max rating 1,594 · 202 solved', url: 'https://www.codechef.com/users/mannav_121' },
  { platform: 'GeeksforGeeks', handle: 'manavpr8a4', metric: '293 score', detail: '142 problems solved', url: 'https://www.geeksforgeeks.org/user/manavpr8a4/' },
  { platform: 'HackerRank', handle: 'manavpofale', metric: '78 problems solved', detail: 'Problem Solving 3★ · Java 5★ · SQL 5★', url: 'https://www.hackerrank.com/profile/manavpofale' },
]

export const certifications = [
  { name: 'McKinsey.org Forward Program', detail: 'McKinsey.org · Certificate of completion · Issued Dec 10, 2026', file: 'assets/credentials/mckinsey-forward-program-certificate.png', linkLabel: 'View certificate', verifyUrl: 'https://www.credly.com/earner/earned/badge/3c80d3d0-08c0-4e4c-99bd-77a5fed434d5' },
  { name: 'Introduction to machine learning concepts', detail: 'Microsoft Learn · Module assessment passed · Completed Jul 17, 2026', file: 'https://learn.microsoft.com/en-in/users/manavpofale-6870/achievements?source=docs', linkLabel: 'View achievement' },
  { name: 'AWS Academy Graduate — Cloud Foundations', detail: 'Training badge · 20 hours · 26 Sep 2026', file: 'assets/credentials/aws-academy-cloud-foundations.pdf' },
  { name: 'JavaScript (Intermediate)', detail: 'HackerRank skill certificate · 15 Jul 2026', file: 'assets/credentials/hackerrank-javascript-intermediate.pdf' },
  { name: 'Problem Solving (Basic)', detail: 'HackerRank skill certificate', file: 'assets/credentials/hackerrank-problem-solving-basic.pdf' },
  { name: 'Software Engineer Intern', detail: 'HackerRank role certificate · 15 Jul 2026', file: 'assets/credentials/hackerrank-software-engineer-intern.pdf' },
  { name: 'Computer Networks and Internet Protocol', detail: 'NPTEL / SWAYAM · IIT Kharagpur · Jan–Apr 2026 · 56% · 12 weeks', file: 'assets/credentials/nptel-computer-networks-internet-protocol.jpg' },
]

export const competitionCertificates = [
  { name: 'Tata Quiz of Tata Imagination Challenge 2026', detail: 'Certificate of participation · Tata Group', file: 'assets/credentials/tata-imagination-challenge-quiz-2026.pdf' },
  { name: 'Adobe University Hackathon', detail: 'Certificate of participation · Adobe', file: 'assets/credentials/adobe-university-hackathon.pdf' },
  { name: 'HackVega 2.0', detail: 'Certificate of participation · MyCareerNet · Nationwide hackathon with 47,000+ engineering students', file: null },
  { name: 'Competition Participation Certificate', detail: 'Participant name shown in the supplied certificate; event title is not available in its text.', file: 'assets/credentials/competition-participation-certificate.pdf' },
]

export const hackathons = [
  'Ascend AI Builders Arena (myOnsite Healthcare) — Semi-finalist',
  'HackVega 2.0 — Participant',
  'Smart India Hackathon (SIH) — Participant',
  'JPMorganChase Code for Good — Participant',
  'Flipkart GRiD 8.0 — Participant',
]

export const skills = [
  { name: 'Languages', icon: 'code', items: ['Python', 'JavaScript', 'Java', 'C', 'SQL'] },
  { name: 'Backend & APIs', icon: 'server', items: ['FastAPI', 'Node.js', 'Express.js', 'REST APIs'] },
  { name: 'AI, data & evaluation', icon: 'brain', items: ['Scikit-learn', 'Isolation Forest', 'LLM evaluation', 'AI-generated code review', 'Code quality assessment', 'PostgreSQL', 'MySQL', 'MongoDB'] },
  { name: 'Frontend', icon: 'web', items: ['React', 'Vite', 'HTML5', 'CSS3'] },
  { name: 'Testing & debugging', icon: 'test', items: ['pytest', 'Unit testing', 'Integration testing', 'Debugging'] },
  { name: 'Infrastructure & tools', icon: 'infra', items: ['AWS', 'Docker', 'Terraform', 'GitHub Actions CI/CD', 'Git', 'GitHub'] },
  { name: 'Computer science fundamentals', icon: 'fundamentals', items: ['Data structures & algorithms', 'OOP', 'DBMS', 'Operating systems', 'Computer networks'] },
]
