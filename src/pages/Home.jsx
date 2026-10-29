import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Code2,
  Sparkles,
  Terminal,
  Download,
  Layers,
  Zap,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectCard from '../components/ProjectCard';

export default function Home() {
  const { personal, projects, skills } = portfolioData;
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="space-y-20 md:space-y-28">
      {/* Hero Section */}
      <section className="relative pt-6 pb-12 md:pt-12 md:pb-16 text-center md:text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Details */}
          <div className="lg:col-span-7 space-y-6">
            {/* Status Pill & Avatar */}
            <div className="flex items-center justify-center md:justify-start gap-3">
              <img
                src={personal.avatar}
                alt={personal.name}
                className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/50 shadow-md shadow-indigo-500/20"
              />
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 shadow-sm backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>{personal.statusBadge}</span>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Hi, I'm <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">{personal.name}</span>
              <br />
              <span className="text-slate-300 font-bold text-3xl sm:text-4xl lg:text-5xl">
                {personal.role}
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-slate-400 max-w-xl mx-auto md:mx-0 leading-relaxed">
              {personal.shortBio}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all duration-300 active:scale-95"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 hover:border-slate-600 transition-all active:scale-95 shadow-sm"
              >
                <span>Get in Touch</span>
              </Link>

              <a
                href="#download-cv"
                onClick={(e) => {
                  e.preventDefault();
                  alert(`Resume preview: ${personal.name} - Full Stack Developer CV ready for download!`);
                }}
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl font-medium text-sm text-slate-400 hover:text-cyan-300 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Resume / CV</span>
              </a>
            </div>

            {/* Stats row */}
            <div className="pt-8 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {personal.stats.map((stat, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-900/40 border border-slate-800/50">
                  <div className="text-2xl font-bold bg-gradient-to-r from-indigo-300 to-cyan-300 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual / Code Card Preview */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Decorative background glow */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500 via-cyan-500 to-purple-600 opacity-25 blur-xl group-hover:opacity-40 transition duration-1000" />
              
              <div className="relative rounded-2xl bg-slate-900/90 border border-slate-800 p-6 shadow-2xl backdrop-blur-xl space-y-4">
                {/* Code Window Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs text-slate-400 font-mono">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <span>developer.config.ts</span>
                  <Terminal className="w-4 h-4 text-slate-500" />
                </div>

                {/* Code Window Body */}
                <pre className="text-xs sm:text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed">
                  <code>
{`const developer = {
  name: "Tamp Wasawat",
  role: "Full Stack Engineer",
  skills: [
    "React", "TypeScript", 
    "Tailwind CSS", "Node.js",
    "PostgreSQL", "Vite"
  ],
  passion: "High-perf web apps",
  status: "Ready to build"
};

// Always shipping clean code`}
                  </code>
                </pre>

                {/* Feature highlight tags */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-1.5 text-cyan-400 font-medium">
                    <Zap className="w-3.5 h-3.5" />
                    <span>Fast & Responsive</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-indigo-400 font-medium">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Modular Architecture</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Selected Works</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Featured Projects
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-md">
              A curated selection of web applications and tools I've engineered recently.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-cyan-300 group transition-colors"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* Tech Stack Highlights */}
      <section className="rounded-3xl bg-slate-900/40 border border-slate-800/80 p-8 sm:p-12 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Code2 className="w-3.5 h-3.5" />
            <span>Tech Arsenal</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Built with modern, industry-standard technologies
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            I build modern digital solutions with scalable architecture, responsive layouts,
            and optimized web performance from Day 1.
          </p>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {[...skills.frontend, ...skills.backend.slice(0, 4)].map((skill) => (
              <span
                key={skill.name}
                className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-900/80 border border-slate-800 text-slate-200 hover:border-cyan-500/50 hover:text-cyan-300 transition-colors"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-8">
        <div className="max-w-2xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Interested in starting a project?
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Whether you have an exciting idea or need an experienced developer for your team,
            I'm always open to discussing new opportunities.
          </p>
          <div className="pt-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white shadow-xl shadow-indigo-600/30 transition-all active:scale-95"
            >
              <span>Let's Connect</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
