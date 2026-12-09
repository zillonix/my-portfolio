import type { Certification } from "@/types";

// Note: filenames with spaces are URL-encoded for valid <img src> values.
// Actual files in public/images/:
//   "Sijil AWS.jpeg", "sijil cisco.jpeg", "Sijil Intern.jpeg"

export const certifications: Certification[] = [
  {
    id: "aws-student-community-day-ai",
    name: "AWS Student Community Day: AI Track",
    issuer: "AWS Student Builder Group & Sunway University",
    year: "2026",
    description:
      "Hands-on training covering Model Context Protocol (MCP) server architecture, safe AI tool integration, and agentic development workflows using Kiro.",
    focusAreas: [
      'Talk: "Giving AI the Keys, Safely: Building MCP Servers from Scratch"',
      'Workshop: "Learn New Development Skills with Kiro — Builder Session"',
    ],
    image: "/images/aws-builder-group.jpeg",
    imageAlt:
      "AWS Student Community Day AI Track session hosted by the AWS Student Builder Group and Sunway University",
    certificateImage: "/images/Sijil%20AWS.jpeg",
    certificateImageAlt:
      "Certificate of participation for AWS Student Community Day AI Track",
  },
  {
    id: "ccna-intro-networks",
    name: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    year: "2025",
    description:
      "Completed foundational training in network architecture, IP addressing (IPv4/IPv6), Ethernet switching, router configuration, and core network security protocols.",
    certificateImage: "/images/sijil%20cisco.jpeg",
    certificateImageAlt:
      "Cisco CCNA Introduction to Networks certificate",
  },
  {
    id: "ukmshape-internship",
    name: "Industrial Training Certificate",
    issuer: "UKMShape, Universiti Kebangsaan Malaysia",
    year: "2026",
    description:
      "Official completion certificate for the IT Support & Maintenance internship at the Open and Distance Learning unit of UKM.",
    certificateImage: "/images/Sijil%20Intern.jpeg",
    certificateImageAlt:
      "UKMShape ODL Industrial Training completion certificate",
  },
  {
    id: "ukm-digital-transformation",
    name: "Kursus Transformasi Digital",
    issuer: "Universiti Kebangsaan Malaysia (UKM)",
    year: "2026",
  },
];
