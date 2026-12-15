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
    image: "public/devspare.png", github: "https://github.com/vaishnavimane896/DevSphere-Frontend", live: "https://mydevsphere1.netlify.app/",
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
    image: "public/excel-flow.png", github: "", live: "https://excel-anlytics.netlify.app/",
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
    image: "public/dineflow-image.png", github: "https://github.com/vaishnavimane896/hotel-frontend", live: "https://hoteldineflow.netlify.app/",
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
    image: "public/quickchat.png", github: "https://github.com/vaishnavimane896/QuickChat", live: "https://vaishnavimane896.github.io/QuickChat/",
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
    image: "public/gemini.png", github: "https://github.com/vaishnavimane896/Gemini", live: "https://vaishnavimane896.github.io/Gemini/",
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

];
