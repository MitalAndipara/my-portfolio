"use client";

import { useEffect, useState } from "react";

const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
];

const skillCategories = [
  {
    title: "Backend",
    accentBar: "from-green-400 to-emerald-600",
    badgeClass: "bg-green-50 text-green-700 border-green-100",
    skills: ["Node.js", "Express.js", "NestJS", "Sails.js", "REST APIs"],
  },
  {
    title: "Frontend",
    accentBar: "from-indigo-400 to-blue-600",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-100",
    skills: ["React.js", "Next.js", "React Native", "Tailwind CSS", "Material UI"],
  },
  {
    title: "Languages",
    accentBar: "from-amber-400 to-orange-500",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-100",
    skills: ["JavaScript", "TypeScript"],
  },
  {
    title: "Database",
    accentBar: "from-blue-400 to-cyan-600",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-100",
    skills: ["MongoDB", "MySQL", "PostgreSQL"],
  },
  {
    title: "Authentication",
    accentBar: "from-purple-400 to-violet-600",
    badgeClass: "bg-purple-50 text-purple-700 border-purple-100",
    skills: ["JWT", "Role-Based Access Control"],
  },
  {
    title: "Real-time",
    accentBar: "from-sky-400 to-cyan-500",
    badgeClass: "bg-sky-50 text-sky-700 border-sky-100",
    skills: ["Socket.IO", "WebSockets"],
  },
  {
    title: "Payments",
    accentBar: "from-emerald-400 to-teal-600",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-100",
    skills: ["Stripe", "Apple In-App Purchases"],
  },
  {
    title: "Cloud & Storage",
    accentBar: "from-orange-400 to-rose-500",
    badgeClass: "bg-orange-50 text-orange-700 border-orange-100",
    skills: ["AWS S3", "Vercel"],
  },
  {
    title: "Tools",
    accentBar: "from-slate-400 to-gray-700",
    badgeClass: "bg-gray-100 text-gray-700 border-gray-200",
    skills: ["Git", "GitHub", "Postman"],
  },
];

const projects = [
  {
    title: "Safely Sentinel",
    url: "https://safetyagent.co/user",
    role: "Full Stack Developer",
    featured: true,
    image: "/safely-sentinel.png",
    imageFirst: false,
    technologies: [
      { name: "Next.js", className: "text-indigo-600 bg-indigo-50" },
      { name: "React Native", className: "text-sky-600 bg-sky-50" },
      { name: "Node.js", className: "text-green-700 bg-green-50" },
      { name: "Express.js", className: "text-gray-700 bg-gray-100" },
      { name: "PostgreSQL", className: "text-blue-700 bg-blue-50" },
      { name: "Stripe", className: "text-violet-700 bg-violet-50" },
      { name: "Apple StoreKit", className: "text-slate-700 bg-slate-100" },
      { name: "Socket.IO", className: "text-cyan-700 bg-cyan-50" },
      { name: "AI APIs", className: "text-emerald-700 bg-emerald-50" },
    ],
    highlights: [
      "Developed REST APIs for equipment inspections, company management, customer management, and automated report generation.",
      "Integrated Stripe subscription payments, automatic renewals, and add-on purchase workflows.",
      "Implemented Apple In-App Purchases using StoreKit for mobile subscriptions.",
      "Developed AI-powered safety inspection workflows with automated scoring and manual inspection support.",
      "Implemented real-time status notifications using PostgreSQL triggers and Socket.IO.",
      "Developed PDF report generation and email-sharing functionality.",
      "Built admin functionality for inspection questions, scoring criteria, and equipment management.",
    ],
  },
  {
    title: "Checkypin",
    url: "https://www.checkypin.com/home",
    role: "Backend Developer",
    featured: false,
    image: "/checkypin.png",
    imageFirst: true,
    technologies: [
      { name: "Node.js", className: "text-green-700 bg-green-50" },
      { name: "Sails.js", className: "text-emerald-700 bg-emerald-50" },
      { name: "React Native", className: "text-sky-600 bg-sky-50" },
      { name: "MongoDB", className: "text-green-600 bg-green-50" },
    ],
    highlights: [
      "Developed REST APIs for restaurant and cafe management, branch management, and user check-ins.",
      "Implemented location-based automatic checkout functionality.",
      "Developed real-time chat and messaging features.",
      "Implemented rewards, stories, and social engagement functionality.",
    ],
  },
  {
    title: "Exclusio",
    url: "https://exclusio.io/login",
    role: "Frontend Developer",
    featured: false,
    image: "/exclusio.png",
    imageFirst: false,
    technologies: [
      { name: "Next.js", className: "text-indigo-600 bg-indigo-50" },
      { name: "React.js", className: "text-blue-600 bg-blue-50" },
      { name: "Python", className: "text-yellow-700 bg-yellow-50" },
    ],
    highlights: [
      "Developed frontend functionality for posts, stories, and real-time chat.",
      "Implemented subscription-based exclusive content and pay-to-unlock features.",
      "Integrated advertisement campaign management and dynamic ad display.",
    ],
  },
  {
    title: "Uphony",
    url: "https://uphony.net",
    role: "Full Stack Developer",
    featured: false,
    image: "/uphony.png",
    imageFirst: true,
    technologies: [
      { name: "Next.js", className: "text-indigo-600 bg-indigo-50" },
      { name: "React Native", className: "text-sky-600 bg-sky-50" },
      { name: "Sails.js", className: "text-emerald-700 bg-emerald-50" },
      { name: "Node.js", className: "text-green-700 bg-green-50" },
    ],
    highlights: [
      "Developed music streaming functionality for web and mobile applications.",
      "Implemented music uploads, downloads, playlists, and purchase features.",
      "Integrated payment gateway functionality.",
      "Developed chat and social interaction features.",
    ],
  },
];

const experienceHighlights = [
  "Develop and maintain full-stack web applications using Node.js, Express.js, React.js, and Next.js.",
  "Design and develop RESTful APIs, authentication systems, and database integrations.",
  "Build responsive frontend interfaces and integrate backend APIs.",
  "Implement payment integrations using Stripe and Apple In-App Purchases.",
  "Develop real-time communication and notification systems using Socket.IO.",
  "Integrate third-party services and AI APIs into application workflows.",
  "Collaborate with frontend, backend, and mobile development teams to deliver application features.",
];

export default function Home() {
  const [loaderStage, setLoaderStage] = useState<"visible" | "exiting" | "done">("visible");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");
  const [heroReady, setHeroReady] = useState(false);

  // Initial brief splash loader
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const exitDelay = prefersReduced ? 0 : 850;
    const doneDelay = prefersReduced ? 0 : 1350;

    const exitTimer = window.setTimeout(() => {
      setLoaderStage("exiting");
      setHeroReady(true);
    }, exitDelay);

    const doneTimer = window.setTimeout(() => {
      setLoaderStage("done");
    }, doneDelay);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  // Scroll progress bar & active navigation link
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);

      let current = "";
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll reveal observer for all reveal variants
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    document
      .querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale")
      .forEach((el) => {
        observer.observe(el);
      });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#0F172A] font-sans overflow-x-clip relative">
      {/* Intro Loading Splash */}
      {loaderStage !== "done" && (
        <div
          aria-hidden="true"
          className={`loader-splash fixed inset-0 z-[100] bg-[#0F172A] text-white flex flex-col items-center justify-center ${loaderStage === "exiting" ? "loader-exit" : ""
            }`}
        >
          <div className="relative flex flex-col items-center gap-5 px-6">
            <div className="text-4xl sm:text-5xl font-extrabold tracking-tighter loader-wordmark">
              MITAL<span className="text-blue-400">.</span>
            </div>
            <div className="w-44 h-[3px] bg-white/15 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400 rounded-full loader-progress" />
            </div>
            <span className="text-xs uppercase tracking-[0.28em] text-gray-400">
              Full Stack Developer
            </span>
          </div>
        </div>
      )}

          {/* Subtle Ambient Background Glows */}
          <div className="absolute top-[-120px] right-[-100px] w-[520px] h-[520px] glow-bg blur-3xl pointer-events-none"></div>
          <div className="absolute top-[220px] left-[-160px] w-[420px] h-[420px] glow-bg-alt blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-[-100px] left-[-100px] w-[500px] h-[500px] glow-bg opacity-60 blur-3xl pointer-events-none"></div>

          {/* Header with Scroll Progress Bar */}
          <header className="sticky top-0 z-50 bg-[#F8F9FA]/80 backdrop-blur-md border-b border-gray-200/50 transition-shadow">
            <div
              className="h-[2.5px] bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500 transition-[width] duration-100 ease-out"
              style={{ width: `${scrollProgress}%` }}
            />
            <div className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
              <a href="#" className="text-xl font-bold tracking-tighter hover:scale-105 transition-transform">
                MITAL<span className="text-blue-600">.</span>
              </a>
              <nav className="hidden md:flex space-x-8 text-sm font-medium text-gray-600">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`relative py-1 transition-colors hover:text-black ${isActive ? "text-black font-semibold" : ""
                        }`}
                    >
                      {item.label}
                      <span
                        className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-transform duration-300 origin-left ${isActive ? "scale-x-100" : "scale-x-0"
                          }`}
                      />
                    </a>
                  );
                })}
              </nav>
                <a
                  href="#contact"
                  className="btn-shine bg-black text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-all hover:scale-105 shadow-sm hover:shadow-md"
                >
                  Let&apos;s talk
                </a>
            </div>
          </header>

          {/* Hero Section */}
          <main className="max-w-6xl mx-auto px-6 py-20 md:py-28 flex flex-col items-start text-left relative">
            {/* Subtle Dot Grid Pattern */}
            <div className="absolute inset-0 bg-dot-grid [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_78%)] pointer-events-none opacity-60"></div>

            {/* Floating Particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-red-400 rounded-full animate-drift opacity-70"></div>
              <div className="absolute top-1/3 left-2/3 w-3 h-3 bg-yellow-400 rounded-full animate-drift-reverse opacity-60"></div>
              <div className="absolute top-2/3 left-1/3 w-2 h-2 bg-purple-400 rounded-full animate-drift delay-300 opacity-80"></div>
              <div className="absolute top-1/2 left-1/2 w-3.5 h-3.5 bg-blue-400 rounded-full animate-drift-reverse delay-100 opacity-50"></div>
              <div className="absolute top-3/4 left-3/4 w-2 h-2 bg-green-400 rounded-full animate-drift delay-500 opacity-70"></div>
              <div className="absolute top-1/5 left-4/5 w-3 h-3 bg-pink-400 rounded-full animate-drift-reverse delay-200 opacity-60"></div>
            </div>

                <div className="max-w-4xl relative z-10 w-full">
                  <div
                    className={`flex flex-wrap items-center gap-3 mb-6 transition-all duration-700 ${heroReady ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                      }`}
                  >
                    <span className="bg-white border border-gray-200 text-gray-700 text-xs font-semibold px-4 py-1.5 rounded-full inline-flex items-center space-x-2 shadow-sm">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-green-400"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                      </span>
                      <span>Open to Opportunities</span>
                    </span>
                    <span className="bg-white/80 border border-gray-200 text-gray-600 text-xs font-medium px-4 py-1.5 rounded-full shadow-sm">
                      Rajkot, India
                    </span>
                  </div>

                    <h1
                      className={`text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4 leading-tight transition-all duration-700 delay-100 ${heroReady ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                        }`}
                    >
                      Full Stack{" "}
                      <span className="hero-gradient-text">Developer</span>
                    </h1>

                      <p
                        className={`text-base sm:text-lg md:text-xl font-semibold text-gray-800 mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 transition-all duration-700 delay-200 ${heroReady ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                          }`}
                      >
                        <span>Node.js</span>
                        <span className="text-gray-300">|</span>
                        <span>Express.js</span>
                        <span className="text-gray-300">|</span>
                        <span>React.js</span>
                        <span className="text-gray-300">|</span>
                        <span>Next.js</span>
                      </p>

                        <p
                          className={`text-lg md:text-xl text-gray-600 max-w-2xl mb-8 leading-relaxed transition-all duration-700 delay-300 ${heroReady ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                            }`}
                        >
                          I am a Full Stack Developer with 3 years of professional experience building scalable web applications, REST APIs, and modern user interfaces. Experienced in backend development, database management, payment integrations, real-time communication, and third-party API integrations.
                        </p>

                            <div
                              className={`flex flex-wrap gap-4 transition-all duration-700 delay-[400ms] ${heroReady ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                                }`}
                            >
                              <a
                                href="#projects"
                                className="btn-shine bg-black text-white px-6 py-3 rounded-full flex items-center space-x-2 hover:bg-gray-800 transition-all hover:scale-105 font-medium shadow-md hover:shadow-lg group"
                              >
                                <span>View my work</span>
                                <span className="transition-transform group-hover:translate-x-1">→</span>
                              </a>
                                <a
                                  href="#contact"
                                  className="bg-white border border-gray-300 text-black px-6 py-3 rounded-full hover:bg-gray-50 transition-all hover:scale-105 font-medium shadow-sm hover:shadow-md flex items-center justify-center"
                                >
                                  Contact me
                                </a>
                            </div>
                        </div>

                              {/* Floating Tech Orbit Card (Desktop) */}
                              <div
                                className={`absolute right-4 top-20 hidden lg:flex items-center justify-center w-64 h-64 transition-all duration-1000 delay-300 ${heroReady ? "opacity-100 scale-100" : "opacity-0 scale-90"
                                  }`}
                              >
                                <div className="absolute inset-0 rounded-full border border-dashed border-indigo-200/80 animate-spin-slow"></div>
                                <div className="absolute inset-6 rounded-full border border-blue-200/60 animate-drift-slow"></div>
                                <div className="relative w-28 h-28 animate-float">
                                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/30 via-indigo-400/25 to-emerald-400/25 rounded-3xl blur-xl"></div>
                                  <div className="relative w-full h-full bg-white/75 backdrop-blur-md rounded-3xl border border-white shadow-xl flex flex-col items-center justify-center rotate-6 hover:rotate-0 transition-transform duration-500">
                                    <span className="text-xl font-extrabold tracking-tight text-[#0F172A]">{"</>"}</span>
                                    <span className="text-[10px] font-semibold uppercase tracking-widest text-indigo-600 mt-1">3+ Yrs</span>
                                  </div>
                                </div>
                                <span className="absolute top-2 left-10 bg-white/95 border border-gray-100 shadow-md rounded-full px-3 py-1 text-[11px] font-semibold text-green-700 animate-float-slow">
                                  Node.js
                                </span>
                                <span className="absolute top-12 right-0 bg-white/95 border border-gray-100 shadow-md rounded-full px-3 py-1 text-[11px] font-semibold text-indigo-700 animate-drift-slow">
                                  Next.js
                                </span>
                                <span className="absolute bottom-8 left-2 bg-white/95 border border-gray-100 shadow-md rounded-full px-3 py-1 text-[11px] font-semibold text-violet-700 animate-drift-slow">
                                  Stripe
                                </span>
                                <span className="absolute bottom-4 right-8 bg-white/95 border border-gray-100 shadow-md rounded-full px-3 py-1 text-[11px] font-semibold text-sky-700 animate-float-slow">
                                  Socket.IO
                                </span>
                              </div>

                              {/* Scroll indicator */}
                                <a
                                  href="#about"
                                  aria-label="Scroll to About section"
                                  className="mt-20 self-center text-gray-400 hover:text-gray-700 transition-colors animate-bounce"
                                >
                                  <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                                  </svg>
                                </a>
                              </main>

                              {/* About Section */}
                              <section id="about" className="py-24 bg-white relative reveal">
                                <div className="max-w-3xl mx-auto px-6 text-center space-y-6">
                                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight">About Me</h2>
                                  <p className="text-gray-600 text-lg leading-relaxed">
                                    Focused on building reliable, scalable end-to-end applications — from designing RESTful APIs and databases to crafting responsive Next.js interfaces. My work emphasizes payment systems, real-time notifications, and AI &amp; third-party API integrations.
                                  </p>
                                  <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-sm font-medium text-gray-500">
                                    <span className="flex items-center space-x-1.5">
                                      <span className="relative flex h-2 w-2">
                                        <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-green-400"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                      </span>
                                      <span>Open to Opportunities</span>
                                    </span>
                                    <span>•</span>
                                    <span>3 Years Experience</span>
                                    <span>•</span>
                                    <span>Based in Rajkot, India</span>
                                  </div>
                                </div>
                              </section>

                              {/* Technical Skills Section */}
                                <section id="skills" className="py-24 bg-[#F8F9FA] relative">
                                  <div className="max-w-6xl mx-auto px-6">
                                      <div className="text-center mb-12 reveal">
                                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Technical Skills</h2>
                                        <p className="text-gray-600">Core technologies and capabilities organized by area of expertise.</p>
                                      </div>

                                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                          {
                                            skillCategories.map((category, idx) => (
                                              <div
                                                key={category.title}
                                                style={{ transitionDelay: `${(idx % 3) * 80}ms` }}
                                                className="reveal-scale group relative bg-white/85 backdrop-blur-sm p-6 rounded-2xl border border-gray-100 shadow-sm hover:-translate-y-1 hover-glow overflow-hidden"
                                              >
                                                  <div
                                                    className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${category.accentBar} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                                                  />
                                                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4 group-hover:text-gray-800 transition-colors">
                                                    {category.title}
                                                  </h3>
                                                  <div className="flex flex-wrap gap-2">
                                                    {category.skills.map((skill) => (
                                                      <span
                                                        key={skill}
                                                        className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-transform duration-200 hover:scale-105 ${category.badgeClass}`}
                                                      >
                                                        {skill}
                                                      </span>
                                                    ))}
                                                  </div>
                                              </div>
                                            ))
                                          }
          </div>
                                    </div>
                                </section>

                                {/* Projects Section */}
                                <section id="projects" className="py-24 bg-white relative">
                                  <div className="max-w-6xl mx-auto px-6">
                                      <div className="flex justify-between items-end mb-12 reveal">
                                        <div>
                                          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Selected Work</h2>
                                          <p className="text-gray-600">Production projects highlighting backend APIs, payments, real-time systems, and AI workflows.</p>
                                        </div>
                                      </div>

                                      <div className="grid grid-cols-1 gap-16">
                                          {
                                            projects.map((project, idx) => (
                                              <article
                                                key={project.title}
                                                className={`${idx % 2 === 0 ? "reveal-left" : "reveal-right"
                                                  } bg-white/60 backdrop-blur-xl p-8 rounded-3xl border border-gray-100 shadow-sm hover:-translate-y-2 group flex flex-col md:flex-row gap-10 items-center hover-glow`}
                                              >
                                                {project.imageFirst && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative w-full md:w-1/2 h-64 md:h-80 rounded-2xl overflow-hidden flex items-center justify-center bg-gray-50 flex-shrink-0 shadow-inner"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </a>
                                                )}

                                                <div className="space-y-4 flex-1">
                                                  <div className="flex flex-wrap items-center gap-2">
                                                    {project.featured && (
                      <span className="text-xs font-bold text-white bg-gradient-to-r from-[#0F172A] to-blue-700 px-3 py-1 rounded-full shadow-sm">
                        Featured Project
                      </span>
                    )}
                    {project.technologies.map((tech) => (
                      <span
                        key={tech.name}
                        className={`text-xs font-semibold px-3 py-1 rounded-full transition-transform duration-200 hover:scale-105 ${tech.className}`}
                      >
                        {tech.name}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-3xl font-bold">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 hover:text-blue-600 transition-colors"
                    >
                      <span>{project.title}</span>
                      <span
                        className="text-xl text-gray-400 group-hover:text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </a>
                  </h3>
                  <p className="text-sm text-gray-500 font-medium">Role: {project.role}</p>
                  <ul className="text-gray-600 leading-relaxed text-sm space-y-2 list-disc pl-5">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-shine inline-flex items-center gap-1.5 text-sm font-medium text-[#0F172A] bg-white border border-gray-200 px-4 py-2 rounded-full hover:bg-black hover:text-white hover:border-black transition-all shadow-sm hover:scale-105"
                    >
                      <span>Visit live site</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>

                                                  {!project.imageFirst && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative w-full md:w-1/2 h-64 md:h-80 rounded-2xl overflow-hidden flex items-center justify-center bg-gray-50 flex-shrink-0 shadow-inner"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </a>
                                                  )}
                                              </article>
                                            ))
                                          }
          </div>
                                    </div>
                                </section>

                                {/* Experience Section */}
                                <section id="experience" className="py-24 bg-[#F8F9FA] relative">
                                  <div className="max-w-6xl mx-auto px-6">
                                      <div className="text-center mb-12 reveal">
                                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Work Experience</h2>
                                        <p className="text-gray-600">My professional journey.</p>
                                      </div>

                                          <div className="max-w-3xl mx-auto relative pl-8 sm:pl-10">
                                            <div className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] bg-gradient-to-b from-green-500 via-blue-400 to-transparent rounded-full" />
                                            <div className="relative bg-white/85 backdrop-blur-sm p-8 rounded-2xl border border-gray-100 shadow-sm hover:-translate-y-1 reveal-scale hover-glow">
                                              <span className="absolute -left-[25px] sm:-left-[29px] top-9 flex h-3.5 w-3.5">
                                                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-green-400"></span>
                                                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-green-500 border-2 border-white shadow"></span>
                                              </span>
                                              <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                                                <div>
                                                  <h3 className="text-xl font-bold">Full Stack Developer</h3>
                                                  <a
                                                    href="https://www.logisticinfotech.com/"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-blue-600 hover:underline font-medium"
                                                  >
                                                    Logistic Infotech Pvt. Ltd.
                                                  </a>
                                                  <p className="text-gray-500 text-sm mt-0.5">Rajkot, Gujarat</p>
                                                </div>
                                                <span className="text-sm font-semibold text-green-700 bg-green-50 px-3 py-1 rounded-full w-fit">
                                                  December 2023 – Present
                                                </span>
                                              </div>
                                              <ul className="text-gray-600 mt-5 text-sm leading-relaxed space-y-2 list-disc pl-5">
                                                {experienceHighlights.map((item) => (
                                                  <li key={item}>{item}</li>
                                                ))}
                                              </ul>
                                              <p className="text-gray-500 text-xs mt-5 pt-4 border-t border-gray-100">
                                                Started with a 6-month internship and transitioned into a full-time engineering role.
                                              </p>
                                            </div>
                                          </div>
                                        </div>
                                      </section>

                                      {/* Education Section */}
                                      <section id="education" className="py-24 bg-white relative">
                                        <div className="max-w-6xl mx-auto px-6">
                                            <div className="text-center mb-12 reveal">
                                              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Education</h2>
                                              <p className="text-gray-600">My academic background.</p>
                                            </div>

                                              <div className="max-w-3xl mx-auto relative pl-8 sm:pl-10 space-y-8">
                                                <div className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] bg-gradient-to-b from-indigo-500 via-gray-300 to-transparent rounded-full" />

                                                {/* Degree 1: MCA */}
                                                  <div className="relative bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-100 shadow-sm hover:-translate-y-1 reveal-scale stagger-1 hover-glow">
                                                    <span className="absolute -left-[24px] sm:-left-[28px] top-7 h-3 w-3 rounded-full bg-indigo-500 border-2 border-white shadow"></span>
                                                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                                                      <div>
                                                        <h3 className="text-xl font-bold">Master of Computer Applications (MCA)</h3>
                                                        <p className="text-gray-600">Department of Computer Science, Saurashtra University, Rajkot</p>
                                                      </div>
                                                      <span className="text-sm font-semibold text-gray-600 bg-gray-50 px-3 py-1 rounded-full w-fit">2022 – 2024</span>
                                                    </div>
                                                    <p className="text-gray-500 mt-2 text-sm">Focused on advanced computer science subjects and software development.</p>
                                                    <p className="text-yellow-600 font-semibold text-sm mt-2 flex items-center space-x-1">
                                                      <span>🏆</span>
                                                      <span>University First Rank – Gold Medalist</span>
                                                    </p>
                                                  </div>

                                                  {/* Degree 2: BCA */}
                                                    <div className="relative bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-100 shadow-sm hover:-translate-y-1 reveal-scale stagger-2 hover-glow">
                                                      <span className="absolute -left-[24px] sm:-left-[28px] top-7 h-3 w-3 rounded-full bg-gray-400 border-2 border-white shadow"></span>
                                                      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                                                        <div>
                                                          <h3 className="text-xl font-bold">Bachelor of Computer Applications (BCA)</h3>
                                                          <p className="text-gray-600">Kanasagara College, Saurashtra University</p>
                                                        </div>
                                                        <span className="text-sm font-semibold text-gray-500 bg-gray-100 px-3 py-1 rounded-full w-fit">2018 – 2021</span>
                                                      </div>
                                                      <p className="text-gray-500 mt-2 text-sm">Laid the foundation for software development and web technologies.</p>
                                                    </div>
                                                  </div>
                                                </div>
                                              </section>

                                              {/* Footer */}
                                                  <footer id="contact" className="bg-[#0F172A] text-white py-16 relative overflow-hidden">
                                                    <div className="absolute -top-24 right-0 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none animate-drift-slow"></div>
                                                    <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0 relative z-10 reveal">
                                                      <div className="text-center md:text-left">
                                                        <div className="text-2xl font-bold tracking-tighter mb-2">
                                                          MITAL<span className="text-blue-400">.</span>
                                                        </div>
                                                        <p className="text-gray-400 text-sm">Rajkot, Gujarat, India</p>
                                                        <p className="text-gray-500 text-xs mt-1">© 2026 Mital Andipara. All rights reserved.</p>
                                                      </div>
                                                      <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-2 text-sm text-gray-300">
                                                        <a
                                                          href="https://www.linkedin.com/in/mital-andipara-07877a236"
                                                          target="_blank"
                                                          rel="noopener noreferrer"
                                                          className="hover:text-white transition-colors"
                                                        >
                                                          LinkedIn
                                                        </a>
                                                        <a
                                                          href="mailto:mitalandipara09@gmail.com"
                                                          className="hover:text-white transition-colors"
                                                        >
                                                          mitalandipara09@gmail.com
                                                        </a>
                                                      </div>
                                                      <a
                                                        href="mailto:mitalandipara09@gmail.com"
                                                        className="btn-shine bg-white text-black px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-100 transition-all hover:scale-105 shadow-md"
                                                      >
                                                        Get in touch
                                                      </a>
                                                    </div>
                                                  </footer>
                                                </div>
                                                );
}
