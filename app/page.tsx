"use client";

import { useEffect } from "react";

const skillCategories = [
  {
    title: "Backend",
    badgeClass: "bg-green-50 text-green-700 border-green-100",
    skills: ["Node.js", "Express.js", "NestJS", "Sails.js", "REST APIs"],
  },
  {
    title: "Frontend",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-100",
    skills: ["React.js", "Next.js", "React Native", "Tailwind CSS", "Material UI"],
  },
  {
    title: "Languages",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-100",
    skills: ["JavaScript", "TypeScript"],
  },
  {
    title: "Database",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-100",
    skills: ["MongoDB", "MySQL", "PostgreSQL"],
  },
  {
    title: "Authentication",
    badgeClass: "bg-purple-50 text-purple-700 border-purple-100",
    skills: ["JWT", "Role-Based Access Control"],
  },
  {
    title: "Real-time",
    badgeClass: "bg-sky-50 text-sky-700 border-sky-100",
    skills: ["Socket.IO", "WebSockets"],
  },
  {
    title: "Payments",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-100",
    skills: ["Stripe", "Apple In-App Purchases"],
  },
  {
    title: "Cloud & Storage",
    badgeClass: "bg-orange-50 text-orange-700 border-orange-100",
    skills: ["AWS S3", "Vercel"],
  },
  {
    title: "Tools",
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
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".reveal").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#0F172A] font-sans overflow-x-clip relative">
      {/* Dynamic Background Glows */}
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] glow-bg opacity-70 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-100px] left-[-100px] w-[500px] h-[500px] glow-bg opacity-50 blur-3xl pointer-events-none"></div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#F8F9FA]/80 backdrop-blur-md border-b border-gray-100/50">
        <div className="flex items-center justify-between p-6 max-w-6xl mx-auto">
          <a href="#" className="text-xl font-bold tracking-tighter hover:scale-105 transition-transform">MITAL.</a>
          <nav className="hidden md:flex space-x-8 text-sm font-medium text-gray-600">
            <a href="#about" className="hover:text-black transition-colors">About</a>
            <a href="#skills" className="hover:text-black transition-colors">Skills</a>
            <a href="#projects" className="hover:text-black transition-colors">Projects</a>
            <a href="#experience" className="hover:text-black transition-colors">Experience</a>
            <a href="#education" className="hover:text-black transition-colors">Education</a>
          </nav>
          <a href="#contact" className="bg-black text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-all hover:scale-105 shadow-sm hover:shadow-md">
            Let&apos;s talk
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 py-20 md:py-28 flex flex-col items-start text-left relative">
        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-red-400 rounded-full animate-drift opacity-80"></div>
          <div className="absolute top-1/3 left-2/3 w-3 h-3 bg-yellow-400 rounded-full animate-drift-reverse opacity-70"></div>
          <div className="absolute top-2/3 left-1/3 w-2 h-2 bg-purple-400 rounded-full animate-drift delay-300 opacity-90"></div>
          <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-blue-400 rounded-full animate-drift-reverse delay-100 opacity-60"></div>
          <div className="absolute top-3/4 left-3/4 w-2 h-2 bg-green-400 rounded-full animate-drift delay-500 opacity-80"></div>
          <div className="absolute top-1/5 left-4/5 w-3 h-3 bg-pink-400 rounded-full animate-drift-reverse delay-200 opacity-70"></div>
          <div className="absolute top-1/10 left-1/10 w-2 h-2 bg-indigo-400 rounded-full animate-drift opacity-70"></div>
          <div className="absolute top-4/5 left-1/5 w-2 h-2 bg-orange-400 rounded-full animate-drift-reverse opacity-80"></div>
        </div>

        <div className="max-w-4xl relative z-10">
          <div className="flex flex-wrap items-center gap-3 mb-6 animate-fade-in">
            <span className="bg-white border border-gray-200 text-gray-700 text-xs font-semibold px-4 py-1.5 rounded-full inline-flex items-center space-x-2 shadow-sm">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span>Open to Opportunities</span>
            </span>
            <span className="bg-white/80 border border-gray-200 text-gray-600 text-xs font-medium px-4 py-1.5 rounded-full shadow-sm">
              Rajkot, India
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4 leading-tight animate-fade-in-up">
            Full Stack{" "}
            <span style={{ color: "color-mix(in oklab, #6f7178 60%, transparent)" }}>
              Developer
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 animate-fade-in-up delay-100">
            <span>Node.js</span>
            <span className="text-gray-300">|</span>
            <span>Express.js</span>
            <span className="text-gray-300">|</span>
            <span>React.js</span>
            <span className="text-gray-300">|</span>
            <span>Next.js</span>
          </p>

          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-8 leading-relaxed animate-fade-in-up delay-100">
            I am a Full Stack Developer with 3 years of professional experience building scalable web applications, REST APIs, and modern user interfaces. Experienced in backend development, database management, payment integrations, real-time communication, and third-party API integrations.
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-in-up delay-200">
            <a href="#projects" className="bg-black text-white px-6 py-3 rounded-full flex items-center space-x-2 hover:bg-gray-800 transition-all hover:scale-105 font-medium shadow-md hover:shadow-lg group">
              <span>View my work</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a href="#contact" className="bg-white border border-gray-300 text-black px-6 py-3 rounded-full hover:bg-gray-50 transition-all hover:scale-105 font-medium shadow-sm hover:shadow-md flex items-center justify-center">
              Contact me
            </a>
          </div>
        </div>

        {/* Floating geometric shape */}
        <div className="absolute right-10 top-20 hidden lg:block animate-drift opacity-80">
          <div className="relative w-32 h-32">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#8A9FE7] to-[#D4DDF8] rounded-full blur-xl opacity-60"></div>
            <div className="absolute inset-4 bg-white/20 backdrop-blur-md rounded-2xl border border-white/40 shadow-lg transform rotate-12 flex items-center justify-center">
              <span className="text-sm font-bold text-[#0F172A]/70">{"</>"}</span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <a href="#about" aria-label="Scroll to About section" className="mt-20 self-center text-gray-400 animate-bounce">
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
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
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
      <section id="skills" className="py-24 bg-[#F8F9FA] relative reveal">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Technical Skills</h2>
            <p className="text-gray-600">Core technologies and capabilities organized by area of expertise.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category) => (
              <div
                key={category.title}
                className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 hover-glow"
              >
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${category.badgeClass}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-white relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Selected Work</h2>
              <p className="text-gray-600">Production projects highlighting backend APIs, payments, real-time systems, and AI workflows.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-16">
            {projects.map((project) => (
              <article
                key={project.title}
                className="bg-white/40 backdrop-blur-xl p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group flex flex-col md:flex-row gap-10 items-center reveal hover-glow"
              >
                {project.imageFirst && (
                  <div className="w-full md:w-1/2 h-64 md:h-80 rounded-2xl overflow-hidden flex items-center justify-center bg-gray-50 group-hover:scale-[1.02] transition-transform duration-500 flex-shrink-0 shadow-inner">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                  </div>
                )}

                <div className="space-y-4 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.featured && (
                      <span className="text-xs font-bold text-white bg-[#0F172A] px-3 py-1 rounded-full">
                        Featured Project
                      </span>
                    )}
                    {project.technologies.map((tech) => (
                      <span
                        key={tech.name}
                        className={`text-xs font-semibold px-3 py-1 rounded-full ${tech.className}`}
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
                        <span className="text-xl text-gray-400 group-hover:text-blue-600 transition-colors" aria-hidden="true">↗</span>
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
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F172A] bg-white border border-gray-200 px-4 py-2 rounded-full hover:bg-black hover:text-white hover:border-black transition-all shadow-sm"
                      >
                        <span>Visit live site</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                </div>

                {!project.imageFirst && (
                  <div className="w-full md:w-1/2 h-64 md:h-80 rounded-2xl overflow-hidden flex items-center justify-center bg-gray-50 group-hover:scale-[1.02] transition-transform duration-500 flex-shrink-0 shadow-inner">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-[#F8F9FA] relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Work Experience</h2>
            <p className="text-gray-600">My professional journey.</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-8">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all reveal hover-glow">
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
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Education</h2>
            <p className="text-gray-600">My academic background.</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-8">
            {/* Degree 1: MCA */}
            <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all reveal hover-glow">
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
            <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all reveal hover-glow">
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
      <footer id="contact" className="bg-[#0F172A] text-white py-16 relative">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
          <div className="text-center md:text-left">
            <div className="text-2xl font-bold tracking-tighter mb-2">MITAL.</div>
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
            className="bg-white text-black px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-100 transition-all hover:scale-105 shadow-md"
          >
            Get in touch
          </a>
        </div>
      </footer>
    </div>
  );
}
