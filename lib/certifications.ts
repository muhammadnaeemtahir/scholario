export type CertificateType =
  | "Specialization"
  | "Course Certificate"
  | "Legacy Certification";

export type Certificate = {
  title: string;
  issuer: string;
  /** Platform the credential was earned on, e.g. a course provider. */
  platform: string;
  /** Completion year; the whole collection is ordered by it, newest first. */
  year: number;
  /** Kept for maintenance; the card does not display it. */
  credentialType: CertificateType;
  /** Public verification page, only when one was supplied. */
  verificationUrl?: string;
  /** Certificate image, only when one was supplied. */
  thumbnail?: string;
};

// Array#sort is stable, so credentials sharing a completion year keep the
// order they are listed in below.
function newestYearFirst(a: Certificate, b: Certificate) {
  return b.year - a.year;
}

// Demo data only. These entries show the card layout without claiming any real
// credential. Replace them with your own records and add verification links or
// images only when you can supply genuine ones.
export const certificates: Certificate[] = [
  {
    title: "Example Specialization in Web Application Security",
    issuer: "Example Learning Provider",
    platform: "Example Platform",
    year: 2024,
    credentialType: "Specialization",
  },
  {
    title: "Example Course Certificate: Secure Coding Foundations",
    issuer: "Example Learning Provider",
    platform: "Example Platform",
    year: 2023,
    credentialType: "Course Certificate",
  },
  {
    title: "Example Legacy Certification: Front-End Fundamentals",
    issuer: "Example Learning Provider",
    platform: "Example Platform",
    year: 2022,
    credentialType: "Legacy Certification",
  },
];

// Sort in place rather than chaining off the literal, so the array keeps its
// explicit `Certificate[]` element type.
certificates.sort(newestYearFirst);
