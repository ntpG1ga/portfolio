import React from 'react';
import { motion } from 'motion/react';
import { 
  Github, 
  Mail, 
  ExternalLink, 
  Code2, 
  Cpu, 
  Globe, 
  Sparkles,
  ArrowUpRight,
  Layout,
  Database,
  Terminal
} from 'lucide-react';

const Navbar = () => (
  <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-4xl">
    <div className="bg-white/80 backdrop-blur-xl border border-slate-200/50 px-8 py-4 rounded-[2rem] flex justify-between items-center shadow-xl shadow-slate-200/50">
      <a href="#" className="text-2xl font-display font-black tracking-tighter text-blue-600">NTP<span className="text-indigo-500">.</span></a>
      <div className="hidden md:flex gap-8 text-sm font-bold text-slate-500">
        <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
        <a href="#skills" className="hover:text-blue-600 transition-colors">Skills</a>
        <a href="#projects" className="hover:text-blue-600 transition-colors">Projects</a>
        <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
      </div>
      <a href="#contact" className="bg-slate-900 text-white px-5 py-2 rounded-xl text-sm font-bold hover:bg-blue-600 transition-all">Hire Me</a>
    </div>
  </nav>
);

const Hero = () => (
  <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-32 bg-grid relative overflow-hidden">
    <div className="absolute top-20 left-10 w-64 h-64 bg-blue-400/10 blur-[100px] rounded-full animate-pulse"></div>
    <div className="absolute bottom-20 right-10 w-64 h-64 bg-purple-400/10 blur-[100px] rounded-full animate-pulse delay-700"></div>
    
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="text-center max-w-4xl relative z-10"
    >
      <div className="mb-8 relative inline-block">
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full p-1.5 bg-gradient-to-tr from-blue-600 to-purple-500 shadow-2xl">
          <img 
            src="https://picsum.photos/seed/avatar/400/400" 
            alt="Avatar" 
            className="w-full h-full rounded-full object-cover border-4 border-white"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute -bottom-2 -right-2 bg-white p-2 rounded-full shadow-lg border border-slate-100">
          <Sparkles className="text-blue-600" size={20} />
        </div>
      </div>
      <br />
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-widest mb-8 border border-blue-100 animate-float">
        Software Engineering Student
      </div>
      <h1 className="text-6xl md:text-8xl font-display font-black tracking-tighter mb-8 leading-[0.9]">
        Crafting <span className="text-vibrant">Digital</span> <br /> 
        Masterpieces.
      </h1>
      <p className="text-xl md:text-2xl text-slate-500 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
        I bridge the gap between complex backend logic and seamless user experiences. 
        Currently at Saigon University.
      </p>
      <div className="flex flex-wrap justify-center gap-6">
        <button className="btn-secondary">Download CV</button>
      </div>
    </motion.div>
  </section>
);

const BentoGrid = () => (
  <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
      {/* About Me */}
      <motion.div 
        whileHover={{ y: -5 }}
        className="md:col-span-8 bento-card bg-gradient-to-br from-white to-blue-50/30 flex flex-col md:flex-row gap-8 items-center"
      >
        <div className="w-32 h-32 flex-shrink-0 rounded-2xl overflow-hidden border-2 border-slate-100 shadow-inner">
          <img 
            src="https://picsum.photos/seed/phuc/400/400" 
            alt="About Me" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div>
          <h2 className="text-3xl font-display font-black mb-6">About Me</h2>
          <p className="text-lg text-slate-600 leading-relaxed mb-6">
            I'm a Software Engineering student (2022-2027) with a passion for building 
            scalable backend systems. I love turning complex requirements into clean, 
            maintainable code.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="px-4 py-2 bg-white rounded-xl border border-slate-100 text-sm font-bold text-slate-500">📍 Ho Chi Minh City</div>
            <div className="px-4 py-2 bg-white rounded-xl border border-slate-100 text-sm font-bold text-slate-500">🎓 Saigon University</div>
          </div>
        </div>
      </motion.div>

      {/* Experience Stats */}
      <motion.div 
        whileHover={{ y: -5 }}
        className="md:col-span-4 bento-card bg-white flex flex-col justify-center items-center text-center border-blue-100"
      >
        <div className="text-6xl font-display font-black mb-2 text-blue-600">4+</div>
        <div className="text-blue-500 font-bold uppercase tracking-widest text-xs">Major Projects</div>
      </motion.div>

      {/* Skills Bento */}
      <motion.div 
        whileHover={{ y: -5 }}
        className="md:col-span-4 bento-card flex flex-col justify-between"
      >
        <Terminal className="text-blue-600 mb-6" size={32} />
        <div>
          <h3 className="text-xl font-display font-black mb-2">Backend</h3>
          <p className="text-slate-500 text-sm">Java, Spring Boot, .NET Core, Node.js</p>
        </div>
      </motion.div>

      <motion.div 
        whileHover={{ y: -5 }}
        className="md:col-span-4 bento-card flex flex-col justify-between"
      >
        <Layout className="text-purple-600 mb-6" size={32} />
        <div>
          <h3 className="text-xl font-display font-black mb-2">Frontend</h3>
          <p className="text-slate-500 text-sm">React, TypeScript, Tailwind CSS</p>
        </div>
      </motion.div>

      <motion.div 
        whileHover={{ y: -5 }}
        className="md:col-span-4 bento-card flex flex-col justify-between"
      >
        <Database className="text-emerald-600 mb-6" size={32} />
        <div>
          <h3 className="text-xl font-display font-black mb-2">Database</h3>
          <p className="text-slate-500 text-sm">MySQL, PostgreSQL, MongoDB</p>
        </div>
      </motion.div>
    </div>
  </section>
);

const ProjectCard = ({ title, year, tech, desc, color }) => (
  <motion.div 
    whileHover={{ scale: 1.02 }}
    className="bento-card group cursor-pointer overflow-hidden"
  >
    <div className={`h-48 -mx-8 -mt-8 mb-8 ${color} flex items-center justify-center p-12 transition-all group-hover:scale-110 duration-500`}>
      <div className="w-full h-full bg-white/20 backdrop-blur-md rounded-2xl border border-white/30 shadow-2xl flex items-center justify-center">
        <Code2 className="text-white" size={48} />
      </div>
    </div>
    <div className="flex justify-between items-start mb-4">
      <div>
        <span className="text-blue-600 font-bold text-xs uppercase tracking-widest">{year}</span>
        <h3 className="text-2xl font-display font-black mt-1">{title}</h3>
      </div>
      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
        <ArrowUpRight size={20} />
      </div>
    </div>
    <p className="text-slate-500 text-sm mb-6 leading-relaxed">{desc}</p>
    <div className="flex flex-wrap gap-2">
      {tech.split(', ').map(t => (
        <span key={t} className="px-3 py-1 bg-slate-50 text-slate-500 text-[10px] font-bold rounded-lg border border-slate-100">
          {t}
        </span>
      ))}
    </div>
  </motion.div>
);

const Projects = () => (
  <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
    <div className="flex justify-between items-end mb-16">
      <div>
        <h2 className="text-5xl font-display font-black tracking-tighter mb-4">Selected Work</h2>
        <p className="text-slate-500 font-medium">Pushing the boundaries of what's possible.</p>
      </div>
      <button className="hidden md:block text-blue-600 font-bold hover:underline">View All Projects</button>
    </div>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      <ProjectCard 
        title="Bus Booking System"
        year="2026"
        tech="Java, Spring Boot, MySQL"
        desc="Enterprise-grade booking platform with real-time seat management."
        color="bg-blue-500"
      />
      <ProjectCard 
        title="Mini Supermarket"
        year="2026"
        tech="Java, Spring Boot, MySQL"
        desc="Inventory and sales tracking system for retail environments."
        color="bg-purple-500"
      />
      <ProjectCard 
        title="Mobile Store"
        year="2024"
        tech="Java, Spring Boot, MySQL"
        desc="E-commerce solution with advanced filtering and cart logic."
        color="bg-emerald-500"
      />
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="py-24 px-6">
    <div className="max-w-4xl mx-auto bento-card bg-slate-900 text-white text-center p-16 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,#3b82f6,transparent_70%)] opacity-50"></div>
      <div className="relative z-10">
        <h2 className="text-5xl md:text-6xl font-display font-black tracking-tighter mb-8">
          Ready to start a <br /> <span className="text-blue-400">new project?</span>
        </h2>
        <p className="text-slate-400 text-lg mb-12 max-w-xl mx-auto">
          I'm currently looking for internship opportunities and freelance projects. 
          Let's build something amazing together.
        </p>
        <div className="flex flex-wrap justify-center gap-6">
          <a href="mailto:trongphucgiga@gmail.com" className="btn-primary bg-white text-slate-900 hover:bg-slate-100">
            Email Me
          </a>
          <div className="flex gap-4">
            <a href="#" className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all">
              <Github size={24} />
            </a>
            <a href="#" className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all">
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>
    </div>
    <footer className="mt-24 text-center text-slate-400 text-sm font-bold uppercase tracking-widest">
      Nguyen Trong Phuc &copy; {new Date().getFullYear()} — Built with Passion
    </footer>
  </section>
);

export default function App() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <BentoGrid />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}
