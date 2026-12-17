// image: put screenshots in /public/projects and set e.g. "/projects/devsphere.png". github/live: "" hides the button.
export const projects = [
  {
    id: "devsphere", name: "Devsphere",
    tagline: "Developer community & growth platform",
    description: "A full-stack platform that brings technical discussions, learning roadmaps, coding practice, project collaboration and mentorship together.",
    problem: "Developers split learning, practice and community across many tools. Devsphere puts skill development, peer learning and collaboration in one place.",
    features: [
      "Responsive personalized dashboard with learning progress, coding statistics, activity history and achievements",
      "Active projects and recommended opportunities",
      "Node.js and Express REST APIs with MongoDB storage",
    ],
    stack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    image: "https://res.cloudinary.com/dpzobapgz/image/upload/v1797506084/devspare_m0fyrn.png", github: "https://github.com/vaishnavimane896/DevSphere-Frontend", live: "https://mydevsphere1.netlify.app/",
  },

  {
    id: "ExcelFlow", name: "ExcelFlow",
    tagline: "Excel analytics & visualization platform with AI",
    description: "A full-stack platform that provides analytics, visualizations and AI insights for Excel spreadsheets. Users upload spreadsheets, select columns and get charts, pivot tables and AI-generated insights.",
    features: [
      "React.js front-end with Tailwind CSS and Chart.js visualizations",
      "JWT authentication with role-based access for citizens and municipal admins",
      "Generate charts, pivot tables and AI insights from Excel spreadsheets",
      "AI insights , Quick Summarization powered by Gemini API ",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    image: "https://res.cloudinary.com/dpzobapgz/image/upload/v1797506082/excel-flow_czqkwv.png", github: "", live: "https://excel-anlytics.netlify.app/",
  },


   {
    id: "DineFlow", name: "DineFlow",
    tagline: "Hotel management platform",
    description: "A React.js admin / owner / user dashboard covering room bookings, dining, events, gym and guest management.",
    problem: "Hotel staff need one dashboard to manage bookings and guests across several service modules.",
    features: [
      "JWT authentication with role-protected routes",
      "Centralized API service layer",
      "Booking status management and a guest CRM view",
      "Room, dining, event and gym management modules, Table and floor management.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    image: "https://res.cloudinary.com/dpzobapgz/image/upload/v1797506091/dineflow-image_zfkgpw.png", github: "https://github.com/vaishnavimane896/hotel-frontend", live: "https://hoteldineflow.netlify.app/",
  },


  {
    id: "QuickChat", name: "QuickChat",
    tagline: "Real-time chat application",
    description: "A full-stack chat application with real-time messaging, user authentication and chat rooms.",
    problem: " People want to communicate in real-time with friends and colleagues. QuickChat provides a simple and efficient way to chat online.",
    features: [
     "Real-time messaging with WebSocket",
     "User authentication and authorization with JWT",
     "Chat rooms and private messaging",
    ],
    stack: ["React.js", "Firebase"],
    image: "https://res.cloudinary.com/dpzobapgz/image/upload/v1797506080/quickchat-project_bf73cz.png", github: "https://github.com/vaishnavimane896/QuickChat", live: "https://vaishnavimane896.github.io/QuickChat/",
  },


  {
    id: "Gemini clone", name: "Gemini clone",
    tagline: "AI-powered chat application",
    description: "A full-stack cryptocurrency exchange clone with real-time market data, user authentication and trading functionality.",
    problem: "People want to trade cryptocurrencies in real-time. Gemini clone provides a simple and efficient way to trade online.",
    features: [
     "Real-time AI chat with Gemini API",
     "User authentication and authorization with JWT",
     "Chat History and user profile management",
    ],
    stack: ["React.js", "Gemini API"],
    image: "https://res.cloudinary.com/dpzobapgz/image/upload/v1797506080/gemini-project_ammkj9.png", github: "https://github.com/vaishnavimane896/Gemini", live: "https://vaishnavimane896.github.io/Gemini/",
  },


    {
    id: "srss", name: "Smart Resource Sharing System",
    tagline: "Peer-to-peer rental backend",
    description: "A Spring Boot backend where users list, browse and rent items such as books, tools and electronics.",
    problem: "People own items they rarely use and others need them briefly. SRSS manages listing, availability and the rental lifecycle.",
    features: [
      "Relational MySQL schema (users, resources, transactions) with foreign keys and indexes on email, category and status",
      "Auth, User, Resource and Transaction controllers and services",
      "Rental workflow: pending, approved, active, returned",
    ],
    stack: ["Java", "Spring Boot", "Spring Data JPA", "MySQL", "REST APIs"],
    image: "", github: "", live: "",
  },

{
  id: "sterling-ca", name: "Sterling CA",
  tagline: "Corporate website for a chartered accountancy firm",
  description: "A multi-page, responsive website for a CA firm covering tax, audit and advisory services, with an interactive compliance checklist and a step-by-step consultation booking flow.",
  problem: "CA firms often rely on static, text-heavy sites that don't explain services clearly or make it easy to start a conversation. Sterling CA presents services, process and team in a clear structure and lets clients book a consultation in a few guided steps.",
  features: [
    "Four-page responsive site (Home, About, Services, Contact) with client-side routing",
    "Compliance Readiness Engine: pick an entity profile and get a tailored compliance checklist",
    "Tabbed services (Direct Tax, GST, Audit, Business Setup, Virtual CFO) with deliverables, timelines and process steps",
    "Multi-step consultation booking form with area-of-interest selection and regional liaison desks",
    "Firm milestones timeline, clickable leadership profiles and booking FAQ accordion",
  ],
  stack: ["React.js", "Vite", "Tailwind CSS", "React Router"],
  image: "sterling-ca.png", github: "YOUR_GITHUB_LINK", live: "YOUR_LIVE_LINK",
},

{
  id: "techserve", name: "TechServe",
  tagline: "Marketing website for a digital & IT services agency",
  description: "A modern, fully responsive agency website built with Next.js that showcases web development, SEO and UI/UX services, with case studies, client testimonials and transparent pricing to turn visitors into leads.",
  problem: "Many agency websites list services but don't build trust or guide visitors to take action. TechServe combines clear service pages, proof of results and a simple quote flow so a visitor can understand the offering and get in touch quickly.",
  features: [
    "Conversion-focused landing page with hero, key stats, client logos and clear \"Get a Quote\" calls to action",
    "Six service cards (Web Development, SEO, UI/UX, Re-designing, Maintenance, Static Websites) linking to dedicated service pages",
    "Case studies, client testimonials and a 4-step process section to build credibility",
    "Technology overview and transparent pricing tiers",
    "Dark, responsive UI with a services dropdown navigation",
  ],
  stack: ["Next.js", "React.js", "Tailwind CSS"],
  image: "techserve.png", github: "YOUR_GITHUB_LINK", live: "YOUR_LIVE_LINK",
},




];
