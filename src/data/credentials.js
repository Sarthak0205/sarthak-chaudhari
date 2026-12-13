export const credentials = [
  {
    id: "nptel-programming-java",
    type: "certification",
    title: "Programming in Java",
    holder: "Sarthak Chaudhary",
    issuer: "NPTEL / IIT Kharagpur",
    date: "Jan-Apr 2024",
    duration: "12 weeks",
    category: "Programming",
    certificateType: "Elite",
    score: "60%",
    description:
      "NPTEL Online Certification for successfully completing Programming in Java, coordinated through IIT Kharagpur.",
    image: "/images/credentials/programming-in-java.png",
    documentUrl: "/documents/credentials/programming-in-java.pdf",
    credentialUrl: null,
    featured: true,
    stats: [
      { label: "Certificate Type", value: "Elite" },
      { label: "Score", value: "60%" },
      { label: "Duration", value: "12 weeks" },
    ],
  },
  {
    id: "salary-sense-ieee",
    type: "research-paper",
    title:
      "Salary Sense A Model Pool Driven Developer Salary Prediction and Career Intelligence System",
    authors: [
      "Piyush Nimbalkar",
      "Prachi Patil",
      "Atharva Jadhav",
      "Sarthak Chaudhari",
      "Divya Surve",
    ],
    venue: "2026 International Conference on Computing, Communication, Control and Cyber-Physical Systems (I5CPS)",
    location: "Karaikal, Puducherry, India",
    dates: "26–27 February 2026",
    doi: "10.1109/i5cps67958.2026.11452499",
    summary: "Developers with different skills and experience can have very different salary prospects. The paper explores how to select a prediction model for an individual developer from a pool of models.",
    publisher: "IEEE",
    year: "2026",
    publicationUrl: "https://ieeexplore.ieee.org/document/11452499",
    featured: true,
  },
];

export const credentialFilters = [
  { label: "All", value: "all" },
  { label: "Certifications", value: "certification" },
  { label: "Research Papers", value: "research-paper" },
];
