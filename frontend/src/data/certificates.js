/**
 * Verified certifications shown in the Achievements section.
 *
 * Add a new object for each real certificate. Do not add sample or unverified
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
 * Place certificate files in frontend/public/certificates/ so paths like
 * "/certificates/my-certificate.pdf" resolve in development and production.
 */
export const certificates = [
  // Example shape (commented out on purpose — replace with real entries):
  // {
  //   id: 'example-certificate',
  //   title: 'Certificate Title',
  //   organization: 'Issuing Organization',
  //   issueDate: 'Month YYYY',
  //   image: '/certificates/example-certificate.jpg',
  //   file: '/certificates/example-certificate.pdf',
  //   credentialUrl: 'https://example.com/verify/...',
  // },
];
