import { FaCode, FaServer, FaDatabase, FaCloud, FaMobileAlt, FaTools } from 'react-icons/fa';

export const skillCategories = [
   {
      icon: FaCode,
      color: "text-purple-500",
      title: "Frontend Development",
      desc: "Crafting responsive and interactive user interfaces with modern frameworks.",
      techs: ["React", "Vue.js", "TypeScript", "HTML5", "CSS3", "Tailwind CSS"]
   },
   {
      icon: FaServer,
      color: "text-blue-500",
      title: "Backend Development",
      desc: "Building robust server-side logic and scalable APIs.",
      techs: ["Node.js", "Express", "Python", "Django", "Java", "C#"]
   },
   {
      icon: FaDatabase,
      color: "text-green-500",
      title: "Database Management",
      desc: "Designing efficient data storage and retrieval systems.",
      techs: ["MongoDB", "PostgreSQL", "MySQL", "Firebase", "Redis"]
   },
   {
      icon: FaMobileAlt,
      color: "text-pink-500",
      title: "Mobile Development",
      desc: "Creating cross-platform mobile applications.",
      techs: ["React Native", "Flutter", "Swift", "Kotlin", "Android Studio"]
   },
   {
      icon: FaCloud,
      color: "text-yellow-500",
      title: "Cloud & DevOps",
      desc: "Managing infrastructure and deployment pipelines.",
      techs: ["AWS", "Docker", "Kubernetes", "CI/CD", "Linux"]
   },
   {
      icon: FaTools,
      color: "text-gray-400",
      title: "Tools & Technologies",
      desc: "Essential tools for version control and project management.",
      techs: ["Git", "GitHub", "VS Code", "Postman", "Figma"]
   }
];
