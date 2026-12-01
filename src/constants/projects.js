// Text shared by several projects
const SPRINT =
  "Joined sprint sessions with the development team to understand the app’s features, workflows, and goals.";
const DOCS = "Wrote test case documents covering features and performance.";
const TESTING = "Tested manually until the app met the SOP requirements.";
const EVIDENCE = "Attached test evidence as screenshots with explanations in Trello.";
const PRESENT = "Presented the tested app to the team during sprints.";

const STACK = ["Manual testing", "Test cases", "Trello"];

export const PROJECTS = [
  {
    id: "attendance-app",
    title: "Attendance App",
    summary: "Web-based attendance app for HR and a mobile app for employees.",
    image: "/attendance.jpg",
    type: "QA project",
    date: "Mar 2024 – May 2024",
    stack: STACK,
    details: [
      { label: "Collaboration", text: SPRINT },
      { label: "Test documentation", text: DOCS },
      { label: "Testing", text: TESTING },
      { label: "Evidence", text: EVIDENCE },
      { label: "Reporting", text: PRESENT },
    ],
  },
  {
    id: "jersey-production-app",
    title: "Jersey Production Management App",
    summary: "App for managing the jersey production process.",
    image: "/jersey.jpg",
    type: "QA project",
    date: "Jun 2024 – Dec 2024",
    stack: STACK,
    details: [
      { label: "Test documentation", text: DOCS },
      { label: "Testing", text: TESTING },
      { label: "Evidence", text: EVIDENCE },
    ],
  },
  {
    id: "inventory-b2b-app",
    title: "Inventory Management and B2B Web App",
    summary: "Web app for inventory management (admin) and a B2B portal for buyer partners.",
    image: "/inventory.jpg",
    type: "QA project",
    date: "Sep 2024 – Mar 2025",
    liveUrl: "https://andalasfarm.com/",
    stack: STACK,
    details: [
      { label: "Collaboration", text: SPRINT },
      { label: "Test documentation", text: DOCS },
      { label: "Testing", text: TESTING },
      { label: "Evidence", text: EVIDENCE },
      { label: "Reporting", text: PRESENT },
      { label: "User manual", text: "Wrote the user manual that guides people in using the app." },
    ],
  },
  {
    id: "poultry-farm-app",
    title: "Poultry Farm Management App",
    summary: "App for managing poultry farm operations.",
    image: "/poultry.jpg",
    type: "QA project",
    date: "Oct 2024 – Apr 2025",
    stack: STACK,
    details: [
      { label: "Testing", text: TESTING },
      { label: "Test documentation", text: DOCS },
      { label: "Collaboration", text: "Worked with the development team to resolve issues." },
      {
        label: "Project management",
        text: "Used Trello for task assignment, progress tracking, and team collaboration.",
      },
      { label: "Evidence", text: EVIDENCE },
    ],
  },
  {
    id: "crm-app",
    title: "Customer Relationship Management (CRM) App",
    summary: "Customer relationship management application.",
    image: "/crm.jpg",
    type: "QA project",
    date: "Jan 2024 – Apr 2025",
    stack: STACK,
    details: [
      { label: "Collaboration", text: SPRINT },
      { label: "Test documentation", text: DOCS },
      { label: "Testing", text: TESTING },
      { label: "Evidence", text: EVIDENCE },
      { label: "Reporting", text: PRESENT },
    ],
  },
];