import type { Achievement } from "@/types";

/**
 * Central achievements and certifications catalog.
 * Drop certificate images or PDFs into `public/certificates/` matching the paths below;
 * the content layer checks file availability automatically without code changes.
 */
export const achievements: Achievement[] = [
  {
    id: "nptel-foundations-of-r",
    title: "Foundations of R Software",
    issuer: "NPTEL · IIT Kanpur",
    issuerLogo: "nptel",
    year: "2026",
    badge: "Elite + Gold · Top 5%",
    description:
      "Awarded Elite + Gold Medalist certification, placed in the Top 5% of candidates, and secured a 90% score in the NPTEL Foundations of R Software course offered by IIT Kanpur (2026).",
    certificateImage: "/certificates/nptel-foundations-of-r.png",
    certificatePdf: "/certificates/nptel-foundations-of-r.pdf",
    verificationUrl: undefined,
  },
  {
    id: "aws-fundamentals-of-analytics",
    title: "AWS Certification on Fundamentals of Analytics",
    issuer: "Amazon Web Services (AWS)",
    issuerLogo: "aws",
    badge: "Cloud Analytics",
    description:
      "Completed the AWS Certification covering core concepts and fundamentals of data analytics in cloud environments.",
    certificateImage: "/certificates/aws-fundamentals-of-analytics.png",
    certificatePdf: "/certificates/aws-fundamentals-of-analytics.pdf",
    verificationUrl: undefined,
  },
  {
    id: "lt-ml-using-python",
    title: "Machine Learning using Python (60-Hour Residential)",
    issuer: "L&T Skill Trainers Academy",
    issuerLogo: "lt",
    badge: "60-Hr Residential",
    description:
      "Completed a 60-hour residential training program on Machine Learning using Python conducted by L&T Skill Trainers Academy.",
    certificateImage: "/certificates/lt-ml-using-python.png",
    certificatePdf: "/certificates/lt-ml-using-python.pdf",
    verificationUrl: undefined,
  },
];
