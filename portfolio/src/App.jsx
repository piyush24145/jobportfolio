import { motion, AnimatePresence } from 'framer-motion';
import piyushhkumar from './assets/piyushhkumar.jpeg';
import {
  Download,
  ExternalLink,
  Code,
  Server,
  Wrench,
  Mail,
  MapPin,
  Award,
  ArrowRight,
  Sparkles,
  Terminal
} from 'lucide-react';

function GithubIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}
import { useState, useEffect } from 'react';

import LenisProvider from './components/LenisProvider';
import ParticleBackground from './components/ParticleBackground';
import Hero3D from './components/Hero3D';
import Navbar from './components/Navbar';
import ContactForm from './components/ContactForm';
import ThunderstormEffect from './components/ThunderstormEffect';
import CardNetworkBackground from './components/CardNetworkBackground';

function TypewriterEffect() {
  const words = ["MERN Stack Developer", "AI Enthusiast", "Creative Builder", "Problem Solver"];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 1500);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 40 : 100);

    return () => clearTimeout(timeout);
  }, [subIndex, reverse, index]);

  return (
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-purple font-display font-semibold">
      {words[index].substring(0, subIndex)}
      <span className="animate-pulse text-accent-purple ml-1">|</span>
    </span>
  );
}

function HeroGraphic() {
  const [showPhoto, setShowPhoto] = useState(true);

  return (
    <div className="w-full h-[320px] md:h-[400px] relative flex justify-center items-center">
      <AnimatePresence mode="wait">
        {!showPhoto ? (
          <motion.div
            key="3d-sphere"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8, rotate: 15 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            onClick={() => setShowPhoto(true)}
            className="w-full h-full cursor-pointer relative group"
          >
            <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-black/80 text-white border border-accent-purple/20 px-3.5 py-1.5 rounded-full text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-lg z-10 whitespace-nowrap">
              Click to view my photo 📸
            </div>
            <Hero3D />
          </motion.div>
        ) : (
          <motion.div
            key="profile-photo"
            initial={{ opacity: 0, scale: 0.8, rotate: -15 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            onClick={() => setShowPhoto(false)}
            className="cursor-pointer relative group flex justify-center items-center w-full h-full"
          >
            <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-black/80 text-white border border-accent-blue/20 px-3.5 py-1.5 rounded-full text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-lg z-10 whitespace-nowrap">
              Click to view 3D mesh 🌌
            </div>

            {/* Glowing futuristic outer rings */}
            <div className="absolute w-[240px] h-[240px] md:w-[280px] md:h-[280px] rounded-full border border-dashed border-accent-purple/40 animate-[spin_20s_linear_infinite]" />
            <div className="absolute w-[250px] h-[250px] md:w-[290px] md:h-[290px] rounded-full border border-accent-blue/30 animate-[spin_10s_linear_infinite_reverse]" />

            {/* Glowing background blur */}
            <div className="absolute w-[220px] h-[220px] md:w-[260px] md:h-[260px] rounded-full bg-gradient-to-r from-accent-purple to-accent-blue opacity-25 blur-3xl -z-10 group-hover:opacity-45 transition-opacity duration-500" />

            {/* Circular image container */}
            <div className="w-[220px] h-[220px] md:w-[260px] md:h-[260px] rounded-full p-1 bg-gradient-to-r from-accent-purple via-accent-indigo to-accent-blue shadow-[0_0_35px_rgba(168,85,247,0.3)] transition-all duration-500 group-hover:shadow-[0_0_45px_rgba(59,130,246,0.6)] overflow-hidden">
              <img
                src={piyushhkumar}
                alt="Piyush Kumar Profile"
                className="w-full h-full object-cover rounded-full bg-black/50 border border-white/10 group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Tech badges floating around the photo */}
            <div className="absolute bottom-6 right-6 md:bottom-12 md:right-12 bg-black/80 border border-accent-purple/30 text-white text-[10px] font-mono px-2 py-0.5 rounded-md shadow-lg pointer-events-none">
              MERN
            </div>
            <div className="absolute top-6 left-6 md:top-12 md:left-12 bg-black/80 border border-accent-blue/30 text-white text-[10px] font-mono px-2 py-0.5 rounded-md shadow-lg pointer-events-none">
              AI
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function AnimatedTitle({ text }) {
  const letters = Array.from(text);
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: 0.05 * i },
    }),
  };
  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 120,
      },
    },
    hidden: {
      opacity: 0,
      y: 15,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 120,
      },
    },
  };

  return (
    <motion.span
      style={{ display: "inline-flex", overflow: "hidden" }}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="font-display font-black text-3xl md:text-4xl text-white tracking-tight"
    >
      {letters.map((letter, index) => (
        <motion.span
          variants={child}
          key={index}
          style={{ display: "inline-block", whiteSpace: "pre" }}
        >
          {letter}
        </motion.span>
      ))}
    </motion.span>
  );
}

const themeColors = {
  neural: {
    spotlightBg: 'rgba(168, 85, 247, 0.12)',
    spotlightBorder: 'rgba(168, 85, 247, 0.45)',
    hoverBorder: 'hover:border-accent-purple/30',
    titleGradient: 'group-hover:to-accent-purple',
    badgeBorder: 'group-hover:border-accent-purple/20',
    terminalIcon: 'text-accent-purple',
    tagline: 'text-accent-blue'
  },
  data: {
    spotlightBg: 'rgba(59, 130, 246, 0.12)',
    spotlightBorder: 'rgba(59, 130, 246, 0.45)',
    hoverBorder: 'hover:border-accent-blue/30',
    titleGradient: 'group-hover:to-accent-blue',
    badgeBorder: 'group-hover:border-accent-blue/20',
    terminalIcon: 'text-accent-blue',
    tagline: 'text-accent-purple'
  },
  mesh: {
    spotlightBg: 'rgba(16, 185, 129, 0.12)',
    spotlightBorder: 'rgba(16, 185, 129, 0.45)',
    hoverBorder: 'hover:border-emerald-500/30',
    titleGradient: 'group-hover:to-emerald-400',
    badgeBorder: 'group-hover:border-emerald-500/20',
    terminalIcon: 'text-emerald-500',
    tagline: 'text-accent-indigo'
  }
};

function ProjectCard({ project, index }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setSpotlightPos({ x, y });

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const tiltX = ((y - centerY) / centerY) * 8; // 8 deg max tilt
    const tiltY = ((centerX - x) / centerX) * 8;
    setRotateX(tiltX);
    setRotateY(tiltY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  const theme = themeColors[project.animationType] || themeColors.mesh;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: isHovered ? "none" : "transform 0.5s ease"
      }}
      className={`rounded-2xl border border-white/5 bg-glass-card ${theme.hoverBorder} shadow-[0_0_25px_rgba(0,0,0,0.5)] backdrop-blur-xl overflow-hidden flex flex-col h-full group relative z-10 cursor-pointer`}
    >
      {/* Background Spotlight Glow */}
      <div
        className="absolute pointer-events-none -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
        style={{
          background: `radial-gradient(350px circle at ${spotlightPos.x}px ${spotlightPos.y}px, ${theme.spotlightBg}, transparent 80%)`
        }}
      />

      {/* Themed Interactive Canvas Animation */}
      <CardNetworkBackground
        type={project.animationType || 'mesh'}
        isHovered={isHovered}
        spotlightPos={spotlightPos}
      />

      {/* Interactive Border Spotlight current highlight */}
      <div
        className="absolute pointer-events-none -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        style={{
          background: `radial-gradient(120px circle at ${spotlightPos.x}px ${spotlightPos.y}px, ${theme.spotlightBorder}, transparent 80%)`,
          border: '1.5px solid transparent',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude'
        }}
      />

      {/* Card Header (Terminal Simulation) */}
      <div className="p-4 bg-black/40 border-b border-white/5 flex justify-between items-center relative z-20">
        <div className="flex items-center gap-2">
          <Terminal className={`w-4 h-4 ${theme.terminalIcon} transition-colors duration-300`} />
          <span className="font-mono text-xs text-gray-400">{project.title.toLowerCase().replace(/\s+/g, '-')}.js</span>
        </div>
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
        </div>
      </div>

      <div className="p-8 flex-grow flex flex-col justify-between space-y-6 relative z-20" style={{ transform: "translateZ(30px)" }}>
        <div className="space-y-3">
          <span className={`text-xs font-semibold font-display tracking-widest ${theme.tagline} uppercase transition-colors duration-300`}>
            {project.tagline}
          </span>
          <h3 className={`font-display font-black text-2xl text-white tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white ${theme.titleGradient} transition-all duration-300`}>
            {project.title}
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed pt-2">
            {project.description}
          </p>
        </div>

        <div className="space-y-4">
          {/* Tech Pills */}
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t, tIdx) => (
              <span
                key={tIdx}
                className={`px-2 py-1 rounded bg-white/5 border border-white/5 text-gray-400 text-xs font-mono ${theme.badgeBorder} transition-colors duration-300`}
              >
                {t}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-4 pt-2 border-t border-white/5">
            {project.live !== "#" && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-white hover:text-accent-blue flex items-center gap-1.5 transition-colors relative z-35"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
              </a>
            )}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-gray-400 hover:text-white flex items-center gap-1.5 transition-colors relative z-35"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>Code Repo</span>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function App() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const staggerContainer = {
    initial: {},
    whileInView: { transition: { staggerChildren: 0.15 } },
    viewport: { once: true, margin: "-100px" }
  };

  const projectList = [

    {
      title: "Future Forge AI",
      tagline: "AI CAREER GROWTH PLATFORM",
      description: "An AI-powered career development platform that analyzes resumes, generates personalized learning roadmaps, recommends internships, conducts mock interviews, and provides real-time career mentorship. Integrated with Google Gemini AI and OpenRouter AI to deliver intelligent career guidance, skill-gap analysis, and interview preparation tailored to each user.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Google Gemini AI", "openrouter AI", "Tailwind CSS", "PDF Parser"],
      live: "https://future-forge-ai-dusky.vercel.app/",
      github: "https://github.com/piyush24145/FutureForge-AI",
      animationType: "neural"
    },
    {
      title: "Hostel Mate",
      tagline: "Hostel Management System",
      description: "A comprehensive hostel management system built to digitize and automate hostel operations, including room allocation, student management, leave approvals, complaint resolution, and mess feedback monitoring. Equipped with role-based access control, responsive dashboards, and real-time data management, the platform improves operational efficiency while providing a seamless experience for both administrators and students.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "jsPDF", "PDFKit", "Cloudinary API", "Tailwind CSS"],
      live: "https://hostelmate-iota.vercel.app/",
      github: "https://github.com/piyush24145/HOSTELMATE",
      animationType: "data"
    },
    {
      title: "Khoja Kya",
      tagline: "Lost & Reclaim Platform",
      description: "A community-driven lost and found platform designed to help users report, track, and recover misplaced belongings efficiently. Features secure user authentication, item reporting and verification, claim management, and real-time status updates, creating a reliable and transparent system for reconnecting people with their lost possessions.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Cloudinary API", "Nodemailer", "Tailwind CSS"],
      live: "https://khojakya.vercel.app/",
      github: "https://github.com/piyush24145/khojakya",
      animationType: "mesh"
    },
  ];

  const skillGroups = [
    {
      title: "Frontend",
      icon: <Code className="w-6 h-6 text-accent-purple" />,
      skills: ["React.js", "Redux Toolkit", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion"]
    },
    {
      title: "Backend",
      icon: <Server className="w-6 h-6 text-accent-blue" />,
      skills: ["Node.js", "Express.js", "MongoDB", "RESTful APIs", "Firebase", "AWS"]
    },
    {
      title: "Languages & Tools",
      icon: <Wrench className="w-6 h-6 text-accent-indigo" />,
      skills: ["C/C++", "JavaScript (ES6+)", "Git & GitHub", "Postman", "Docker/Jenkins", "Vercel & Render"]
    }
  ];

  return (
    <LenisProvider>
      <div className="relative min-h-screen grid-overlay selection:bg-accent-purple/30 selection:text-white">
        <ParticleBackground />
        <Navbar />

        {/* Hero Section */}
        <header id="home" className="min-h-screen flex items-center justify-center pt-24 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">

            {/* Hero Text */}
            <div className="lg:col-span-7 flex flex-col text-left space-y-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent-purple/30 bg-accent-purple/10 text-accent-purple text-xs font-semibold tracking-wider w-fit"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AVAILABLE FOR FREELANCE & FULL-TIME</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight text-white leading-none"
              >
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-purple via-accent-indigo to-accent-blue glow-text-purple">PIYUSH KUMAR</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl sm:text-2xl font-light text-gray-300 flex flex-wrap gap-x-2"
              >
                <span>Professional</span> <TypewriterEffect />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-gray-400 text-base md:text-lg max-w-xl leading-relaxed"
              >
                I'm  a Full Stack Developer passionate about crafting modern web applications and AI-powered experiences. I build scalable solutions using React, Node.js, MongoDB, and intelligent technologies, turning complex ideas into impactful digital products.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-wrap gap-4 pt-4"
              >
                <a
                  href="#contact"
                  className="px-6 py-3 rounded-lg font-display font-semibold text-white tracking-wide bg-gradient-to-r from-accent-purple to-accent-indigo hover:from-accent-indigo hover:to-accent-blue shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_25px_rgba(59,130,246,0.5)] transition-all duration-300 flex items-center gap-2"
                >
                  <span>Get In Touch</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="https://drive.google.com/file/d/1md0QKuhNCXEb5okYroNlg0-YcjNU-eZb/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-lg font-display font-semibold text-gray-300 hover:text-white border border-white/10 hover:border-accent-purple/50 bg-white/5 hover:bg-accent-purple/5 transition-all duration-300 flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download CV</span>
                </a>
              </motion.div>
            </div>

            {/* Hero 3D Graphic */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-5 flex justify-center items-center"
            >
              <HeroGraphic />
            </motion.div>
          </div>
        </header>

        {/* About Section */}
        <section id="about" className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/5">
          <div className="relative overflow-hidden rounded-3xl border border-white/5 bg-black/40 p-8 md:p-16">
            <ThunderstormEffect />

            <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto space-y-4 relative z-10">
              <h2 className="font-display font-black text-3xl md:text-4xl text-white tracking-tight">
                ABOUT <span className="text-accent-purple lightning-text">ME</span>
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-accent-purple to-accent-blue mx-auto rounded-full" />
              <p className="text-gray-300 text-lg leading-relaxed pt-4 font-light">
                ABOUT ME

                I am a passionate Full Stack Developer based in India, focused on building modern web applications and AI-powered solutions using the MERN Stack. I enjoy creating responsive user interfaces, scalable backend systems, and seamless user experiences that solve real-world problems.

                My expertise includes React.js, Node.js, Express.js, MongoDB, and modern frontend technologies. I am particularly interested in integrating AI APIs, developing intelligent applications, and continuously learning new technologies to improve my development skills.

              </p>
              <p className="text-gray-300 text-lg leading-relaxed font-light">
                When I'm not coding, I enjoy exploring emerging web technologies, improving my problem-solving abilities through Data Structures and Algorithms, and working on innovative projects that combine creativity with technology.

              </p>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/5">
          <div className="space-y-12">
            <motion.div {...fadeInUp} className="text-center max-w-2xl mx-auto space-y-4">
              <h2 className="font-display font-black text-3xl md:text-4xl text-white tracking-tight">
                MY <span className="text-accent-blue">SKILLS</span>
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto rounded-full" />
              <p className="text-gray-400 text-base">
                Here is a summary of the technical disciplines and languages I work with day to day.
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {skillGroups.map((group, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  className="electric-card group/card"
                >
                  <div className="electric-card-inner">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-full pointer-events-none" />

                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 shadow-inner group-hover/card:scale-110 group-hover/card:border-accent-purple/40 group-hover/card:shadow-[0_0_15px_rgba(168,85,247,0.3)] transition-all duration-300">
                        {group.icon}
                      </div>
                      <h3 className="font-display font-bold text-lg text-white tracking-wide">{group.title}</h3>
                    </div>

                    <ul className="space-y-3">
                      {group.skills.map((skill, sIdx) => (
                        <li key={sIdx} className="flex items-center gap-2.5 text-gray-300 hover:text-white transition-colors duration-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-purple shadow-[0_0_8px_var(--color-accent-purple)] group-hover/card:bg-accent-blue group-hover/card:shadow-[0_0_8px_var(--color-accent-blue)] transition-all duration-300" />
                          <span className="text-sm font-medium">{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/5 relative">
          {/* Aurora Glow Overlay background */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-purple/5 to-transparent blur-3xl pointer-events-none -z-10" />

          <div className="space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <div className="h-[48px] flex justify-center items-center">
                <AnimatedTitle text="FEATURED PROJECTS" />
              </div>
              <div className="w-16 h-1 bg-gradient-to-r from-accent-purple via-accent-indigo to-accent-blue mx-auto rounded-full" />
              <p className="text-gray-400 text-base">
                A selection of applications demonstrating complex full-stack execution, payment flow implementations, and AI connectivity.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {projectList.map((project, idx) => (
                <ProjectCard project={project} index={idx} key={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* Experience & Achievements Section */}
        <section id="experience" className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/5">
          <div className="space-y-16">
            <motion.div {...fadeInUp} className="text-center max-w-2xl mx-auto space-y-4">
              <h2 className="font-display font-black text-3xl md:text-4xl text-white tracking-tight">
                EXPERIENCE & <span className="text-accent-purple">ACHIEVEMENTS</span>
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-accent-purple to-accent-indigo mx-auto rounded-full" />
              <p className="text-gray-400 text-base">
                Milestones, competitive hackathons, and communities I actively build and participate in.
              </p>
            </motion.div>

            {/* Timeline */}
            <div className="max-w-3xl mx-auto relative border-l-2 border-white/5 space-y-12 pl-6 md:pl-10">

              {/* Achievement 1 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <div className="absolute -left-[43px] md:-left-[51px] top-1.5 p-2 rounded-full bg-bg-space border-2 border-accent-purple shadow-[0_0_10px_rgba(168,85,247,0.3)]">
                  <Award className="w-4 h-4 text-accent-purple" />
                </div>
                <div className="p-6 rounded-2xl glass-panel relative">
                  <span className="text-xs font-mono text-accent-purple/80">COMPETITIVE TALENT</span>
                  <h3 className="font-display font-bold text-lg text-white mt-1">Unstop Talent Park</h3>
                  <p className="text-gray-400 text-sm mt-2">
                    Successfully cracked the competitive initial evaluation rounds in the Unstop Talent Park event, securing an overall rank in the top 700 nationwide participants.
                  </p>
                </div>
              </motion.div>

              {/* Achievement 2 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="relative"
              >
                <div className="absolute -left-[43px] md:-left-[51px] top-1.5 p-2 rounded-full bg-bg-space border-2 border-accent-blue shadow-[0_0_10px_rgba(59,130,246,0.3)]">
                  <Code className="w-4 h-4 text-accent-blue" />
                </div>
                <div className="p-6 rounded-2xl glass-panel relative">
                  <span className="text-xs font-mono text-accent-blue/80">COMMUNITY VOLUNTEER</span>
                  <h3 className="font-display font-bold text-lg text-white mt-1">FORCE IIITU Member</h3>
                  <p className="text-gray-400 text-sm mt-2">
                    Active volunteer member of FORCE (Forum of Computer Engineers) at IIIT Una. Collaborating to host workshops, organize institute hackathons, and mentor engineering peers.
                  </p>
                </div>
              </motion.div>

              {/* Achievement 3 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="relative"
              >
                <div className="absolute -left-[43px] md:-left-[51px] top-1.5 p-2 rounded-full bg-bg-space border-2 border-accent-indigo shadow-[0_0_10px_rgba(99,102,241,0.3)]">
                  <Sparkles className="w-4 h-4 text-accent-indigo" />
                </div>
                <div className="p-6 rounded-2xl glass-panel relative">
                  <span className="text-xs font-mono text-accent-indigo/80">NATIONAL HACKATHON</span>
                  <h3 className="font-display font-bold text-lg text-white mt-1">Smart India Hackathon (SIH)</h3>
                  <p className="text-gray-400 text-sm mt-2">
                    Participated in Smart India Hackathon, designing and prototyping hardware/software solutions to solve pressing real-world governance challenges.
                  </p>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

            {/* Info Cards */}
            <div className="lg:col-span-5 flex flex-col text-left space-y-6">
              <motion.div {...fadeInUp} className="space-y-4">
                <h2 className="font-display font-black text-3xl md:text-4xl text-white tracking-tight">
                  LET'S <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-purple to-accent-blue">CONNECT</span>
                </h2>
                <div className="w-16 h-1 bg-gradient-to-r from-accent-purple to-accent-blue rounded-full" />
                <p className="text-gray-400 text-base leading-relaxed pt-2">
                  Have an interesting project, a job opportunity, or just want to chat about web technology and design? Send a message and let's bring your ideas to life.
                </p>
              </motion.div>

              <motion.div
                variants={staggerContainer}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true }}
                className="space-y-4 pt-4"
              >
                <div className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/2 hover:bg-white/5 transition-all duration-300">
                  <div className="p-3 rounded-lg bg-accent-purple/10 text-accent-purple">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-gray-500 uppercase">Send an Email</span>
                    <a href="mailto:piyushkumar.dev@gmail.com" className="text-sm font-semibold text-white hover:text-accent-purple transition-colors">
                      piyushkumar04136@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/2 hover:bg-white/5 transition-all duration-300">
                  <div className="p-3 rounded-lg bg-accent-blue/10 text-accent-blue">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-gray-500 uppercase">Based In</span>
                    <span className="text-sm font-semibold text-white">Himachal Pradesh, India</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 border-t border-white/5 text-center text-gray-500 text-xs font-mono max-w-7xl mx-auto">
          <p>© {new Date().getFullYear()} PIYUSH KUMAR. All rights reserved.</p>
          <p className="mt-2 text-gray-600">Built with React 19, Vite, Tailwind CSS v4 & Framer Motion</p>
        </footer>
      </div>
    </LenisProvider>
  );
}

export default App;
