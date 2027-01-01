"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Code, FileText } from "lucide-react";
import CanvasBackground from "../CanvasBackground";

const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const roles = ["AI & Software Developer", "AI Application Builder", "Full Stack Engineer", "Backend & API Developer"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);
  const spotlightRef = useRef<HTMLDivElement>(null);

  // Typewriter effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = roles[roleIndex];

    const handleType = () => {
      if (!isDeleting) {
        setDisplayText(currentFullText.substring(0, displayText.length + 1));
        setTypingSpeed(80); // Typing speed
        if (displayText === currentFullText) {
          timer = setTimeout(() => setIsDeleting(true), 2000); // Wait before delete
          return;
        }
      } else {
        setDisplayText(currentFullText.substring(0, displayText.length - 1));
        setTypingSpeed(45); // Deleting speed
        if (displayText === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, typingSpeed]);

  // Spotlight mouse follow effect
  useEffect(() => {
    const spotlight = spotlightRef.current;
    if (!spotlight) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      gsapToSpotlight(clientX, clientY);
    };

    const gsapToSpotlight = (x: number, y: number) => {
      if (spotlight) {
        spotlight.style.background = `radial-gradient(ellipse 450px 450px at ${x}px ${y}px, rgba(0, 247, 255, 0.08) 0%, transparent 80%)`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const navHeight = window.innerWidth >= 768 ? 90 : 30;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: Math.max(0, elementPosition - navHeight),
        behavior: "smooth"
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative w-full min-h-screen bg-[#050816] overflow-x-clip flex flex-col justify-between isolate py-12 md:py-0"
    >
      {/* Dynamic 3D canvas backdrop particles */}
      <CanvasBackground />

      {/* Futuristic Cursor-Following Spotlight Overlay */}
      <div 
        ref={spotlightRef}
        className="pointer-events-none absolute inset-0 z-10 transition-all duration-300"
        style={{
          background: "radial-gradient(ellipse 450px 450px at 50% 50%, rgba(0, 247, 255, 0.06) 0%, transparent 80%)",
        }}
      />

      {/* Grid background structure */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      {/* Ambient color mesh blobs */}
      <div className="absolute top-[20%] left-[10%] w-[35rem] h-[35rem] gradient-blob bg-[#2563eb]/10 z-0 animate-pulse" />
      <div className="absolute bottom-[20%] right-[10%] w-[40rem] h-[40rem] gradient-blob bg-[#7c3aed]/10 z-0 animate-pulse" />

      {/* Main hero typography card container */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 max-w-7xl mx-auto z-20 w-full pt-16 pb-28 sm:pb-24 relative">
        {/* Animated tag badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="px-4 py-1.5 rounded-full border border-accent/35 bg-accent/10 text-purple-300 text-xs uppercase tracking-[0.22em] font-medium font-poppins mb-5 shadow-[0_0_15px_rgba(124,58,237,0.15)]"
        >
          Open to AI-Agentic & Software Internships
        </motion.div>

        {/* Primary Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.8, ease: "easeOut" }}
          className="text-center text-4xl sm:text-5xl md:text-7xl lg:text-[5.25rem] text-white leading-[1.06] tracking-tight px-4 max-w-5xl font-bold font-outfit"
        >
          AI &amp;{" "}
          <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            Software Developer
          </span>
        </motion.h1>

        {/* Supporting Headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.8, ease: "easeOut" }}
          className="mt-4 text-center text-xl sm:text-2xl md:text-3xl text-neutral-200 font-light tracking-tight px-4 max-w-3xl"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          Building Intelligent Applications &amp; AI-Powered Solutions.
        </motion.p>

        {/* Short Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.8, ease: "easeOut" }}
          className="mt-4 text-center text-sm sm:text-base text-neutral-400 font-poppins leading-relaxed max-w-2xl px-4"
        >
          I build intelligent applications, AI-powered solutions, and scalable web experiences. Passionate about solving real-world problems through AI, automation, and modern software development.
        </motion.p>

        {/* Primary CTA Buttons: View My Projects, Explore GitHub, Contact Me */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
          className="mt-8 flex flex-col sm:flex-row items-center gap-3.5 sm:gap-4 flex-wrap justify-center"
        >
          {/* 1. View My Projects */}
          <button
            onClick={() => scrollToSection("projects")}
            className="group relative flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white text-sm font-semibold font-poppins tracking-wide transition-all duration-300 shadow-[0_0_24px_rgba(124,58,237,0.35)] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] cursor-pointer"
          >
            <span>View My Projects</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* 2. Explore GitHub */}
          <a
            href="https://github.com/Tushar-1208-cyber"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2.5 px-6 py-3 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] hover:border-violet-400/50 text-white text-sm font-semibold font-poppins tracking-wide transition-all duration-300 cursor-pointer"
          >
            <Github className="h-4 w-4 text-violet-400 group-hover:scale-110 transition-transform" />
            <span>Explore GitHub</span>
          </a>

          {/* 3. Contact Me */}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("contact");
            }}
            className="flex items-center gap-2 px-6 py-3 rounded-full border border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20 hover:border-blue-400/60 text-blue-200 hover:text-white text-sm font-semibold font-poppins tracking-wide transition-all duration-300 cursor-pointer"
          >
            <span>Contact Me</span>
          </a>
        </motion.div>

        {/* Secondary Social & Resume Row */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-6 flex items-center justify-center gap-3 flex-wrap"
        >
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="Tushar_Gupta_Resume.pdf"
            className="px-4 py-2 rounded-2xl border border-white/10 hover:border-violet-400/50 text-xs font-semibold uppercase tracking-widest font-poppins text-neutral-300 hover:text-white bg-white/[0.02] hover:bg-white/[0.06] transition-all flex items-center gap-2 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-violet-400" />
            Resume
          </a>

          <a
            href="https://www.linkedin.com/in/tushar-gupta-52b6a5292/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-4 py-2 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:border-[#0a66c2]/60 text-neutral-300 hover:text-white transition-all duration-300 cursor-pointer"
          >
            <Linkedin className="h-4 w-4 text-[#0a66c2] group-hover:scale-110 transition-transform" />
            <span className="text-xs font-semibold tracking-wider font-poppins">LinkedIn</span>
          </a>

          <a
            href="https://leetcode.com/u/tushargupta1208/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-4 py-2 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:border-amber-500/60 text-neutral-300 hover:text-white transition-all duration-300 cursor-pointer"
          >
            <Code className="h-4 w-4 text-amber-500 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-semibold tracking-wider font-poppins">LeetCode</span>
          </a>
        </motion.div>
      </div>

      {/* Floating typing typewriter subtitle */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="relative sm:absolute sm:bottom-10 inset-x-0 z-30 flex items-center justify-center gap-x-2 text-sm sm:text-base text-neutral-400 px-6 pb-20 sm:pb-0 font-semibold"
      >
        <span className="whitespace-nowrap font-poppins text-xs md:text-sm tracking-widest uppercase">
          Hello, I&apos;m Tushar Gupta, a
        </span>
        <span 
          className="whitespace-nowrap text-white inline-block w-[180px] sm:w-[260px] font-outfit text-left text-primary font-bold drop-shadow-[0_0_10px_rgba(0,247,255,0.3)]"
        >
          {displayText}
          <span className="animate-ping ml-[2px] inline-block font-extrabold">_</span>
        </span>
      </motion.div>


      {/* Floating mouse-scroll indicator at the bottom */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
        className="absolute bottom-8 right-8 z-30 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] text-neutral-500 font-poppins">Scroll to explore</span>
        <div className="w-[18px] h-[30px] rounded-full border border-neutral-600 flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-[4px] h-[6px] bg-primary rounded-full"
          />
        </div>
      </motion.div>

      {/* Shadow gradient bottom fade-out */}
      <div className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none z-20 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}
