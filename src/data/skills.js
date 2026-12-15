import { FaJava, FaHtml5, FaCss3Alt } from "react-icons/fa";
import {
  SiJavascript, SiPython, SiReact, SiNextdotjs, SiTailwindcss, SiBootstrap,
  SiNodedotjs, SiExpress, SiSpringboot, SiSpring, SiJsonwebtokens, SiMysql, SiMongodb,
  SiGit, SiGithub, SiNetlify, SiPostman,
} from "react-icons/si";
import { Database, Smartphone, Webhook, Code2 } from "lucide-react";

export const skills = [
  { category: "Languages", items: [
    { name: "Java", icon: FaJava }, { name: "JavaScript (ES6+)", icon: SiJavascript },
    { name: "Python", icon: SiPython }, { name: "SQL", icon: Database },
  ]},
  { category: "Frontend", items: [
    { name: "React.js", icon: SiReact }, { name: "Next.js", icon: SiNextdotjs },
    { name: "Tailwind CSS", icon: SiTailwindcss }, { name: "HTML5", icon: FaHtml5 },
    { name: "CSS3", icon: FaCss3Alt }, { name: "Bootstrap", icon: SiBootstrap },
    { name: "Responsive Design", icon: Smartphone },
  ]},
  { category: "Backend", items: [
    { name: "Node.js", icon: SiNodedotjs }, { name: "Express.js", icon: SiExpress },
    { name: "Spring Boot", icon: SiSpringboot }, { name: "Spring Data JPA", icon: SiSpring },
    { name: "REST APIs", icon: Webhook }, { name: "JWT Authentication", icon: SiJsonwebtokens },
  ]},
  { category: "Databases", items: [
    { name: "MySQL", icon: SiMysql }, { name: "MongoDB", icon: SiMongodb },
  ]},
  { category: "Tools & Platforms", items: [
    { name: "Git", icon: SiGit }, { name: "GitHub", icon: SiGithub },
    { name: "Netlify", icon: SiNetlify }, { name: "VS Code", icon: Code2 },
    { name: "Postman", icon: SiPostman }, 
  ]},
];
