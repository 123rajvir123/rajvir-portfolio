/**
 * Verified certifications shown in the Achievements section.
 *
 * Every entry below is a real certificate. Do not add sample or unverified
 * entries — the Certifications component renders an honest empty state while
 * this array is empty.
 *
 * Supported fields per certificate:
 *   id            unique string (required)
 *   title         certificate title (required)
 *   organization  issuing organization (required)
 *   issueDate     optional readable date, e.g. "March 2026"
 *   image         optional local path or https URL for the preview image,
 *                 e.g. "/certificates/my-certificate.jpg"
 *   file          optional PDF or image path opened by "View Certificate",
 *                 e.g. "/certificates/my-certificate.pdf". PDFs open in a new
 *                 tab; images open in the enlarged preview dialog.
 *   credentialUrl optional https verification link, shown as "Verify credential"
 *
 * Certificate files live in frontend/public/certificates/ so paths like
 * "/certificates/my-certificate.pdf" resolve in development and production.
 */
export const certificates = [
  {
    id: 'deloitte-technology-job-simulation',
    title: 'Deloitte Technology Job Simulation',
    organization: 'Deloitte (via Forage)',
    issueDate: '29 June 2026',
    image: '/certificates/deloitte-technology-job-simulation.jpg',
    file: '/certificates/deloitte-technology-job-simulation.pdf',
  },
  {
    id: 'artificial-intelligence-and-machine-learning',
    title: 'Artificial Intelligence and Machine Learning',
    organization: 'Scholiverse Educare Private Limited',
    issueDate: '11 February 2026',
    image: '/certificates/artificial-intelligence-and-machine-learning.jpg',
    file: '/certificates/artificial-intelligence-and-machine-learning.pdf',
  },
  {
    id: 'full-stack-web-development-mern-with-ai',
    title: 'Full Stack Web Development Using MERN with AI',
    organization: 'The Core Systems',
    issueDate: '4 August 2025',
    image: '/certificates/full-stack-web-development-mern-with-ai.jpg',
  },
];
