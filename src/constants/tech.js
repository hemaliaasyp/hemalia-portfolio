const devicon = (name) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${name}/${name}-original.svg`;

// Strongest first. Logos for DBeaver, JMeter and Katalon are local files in /public/logos
// (added in Step 3), because they may not exist in devicon.
export const TECH = [
  { name: "Git", icon: devicon("git") },
  { name: "GitHub", icon: devicon("github") },
  { name: "Postman", icon: devicon("postman") },
  { name: "DBeaver", icon: "/logos/dbeaver.svg" },
  { name: "Figma", icon: devicon("figma") },
  { name: "JMeter", icon: "/logos/jmeter.svg" },
  { name: "Katalon", icon: "/logos/katalon.svg" },
];