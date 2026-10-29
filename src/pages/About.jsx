import {
  User,
  Briefcase,
  GraduationCap,
  Code,
  Server,
  Wrench,
  Sparkles,
  MapPin,
  Languages,
  Coffee,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { personal, skills, experience, education } = portfolioData;

  return (
    <div className="space-y-16 md:space-y-24">
      {/* Intro / Bio Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Portrait & Quick info */}
        <div className="lg:col-span-4 space-y-6">
          <div className="relative rounded-3xl bg-slate-900/60 border border-slate-800 p-6 overflow-hidden backdrop-blur-md text-center space-y-4">
            {/* Ambient Avatar Glow */}
            <div className="relative mx-auto w-36 h-36 rounded-full p-1 bg-gradient-to-tr from-indigo-500 via-cyan-400 to-purple-500 shadow-xl shadow-indigo-500/20">
              <img
                src={personal.avatar}
                alt={personal.name}
                className="w-full h-full object-cover rounded-full"
              />
              <div className="absolute bottom-1 right-2 w-6 h-6 rounded-full bg-emerald-500 border-2 border-slate-950 flex items-center justify-center text-[10px] text-white">
                ✓
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white">{personal.name}</h2>
              <p className="text-xs text-cyan-400 font-medium mt-0.5">{personal.role}</p>
            </div>

            {/* Quick Info Grid */}
            <div className="pt-4 border-t border-slate-800 text-left space-y-2.5 text-xs text-slate-300">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{personal.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Languages className="w-4 h-4 text-slate-400 shrink-0" />
                <span>Thai (Native) · English (Professional)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Coffee className="w-4 h-4 text-slate-400 shrink-0" />
                <span>UI Architecture & Clean Code Enthusiast</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Bio & Core Philosophy */}
        <div className="lg:col-span-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-950/60 border border-indigo-500/30 text-indigo-300">
            <User className="w-3.5 h-3.5" />
            <span>Biography & Philosophy</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Passionate about transforming complex problems into elegant digital interfaces.
          </h1>

          <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            <p>
              I am a Full Stack & Frontend Developer dedicated to creating fast, responsive, and
              human-centered web experiences. I love crafting interfaces that feel intuitive and
              effortless while maintaining a rock-solid, scalable architectural foundation.
            </p>
            <p>
              My journey began tinkering with web standards and interactive software. Over the years,
              I've built end-to-end applications from scratch — designing interactive React user
              interfaces, optimizing bundle sizes with Vite, constructing REST/GraphQL APIs with Node.js,
              and deploying high-availability services to modern cloud environments.
            </p>
          </div>

          {/* Core Values Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-xs">
                01
              </div>
              <h3 className="text-sm font-semibold text-white">Performance First</h3>
              <p className="text-xs text-slate-400">
                Optimized rendering, minimal bundle footprints, and sub-second load times.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-xs">
                02
              </div>
              <h3 className="text-sm font-semibold text-white">Responsive & Accessible</h3>
              <p className="text-xs text-slate-400">
                Pixel-perfect across mobile, tablet, desktop, adhering to WCAG standards.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-xs">
                03
              </div>
              <h3 className="text-sm font-semibold text-white">Maintainable Code</h3>
              <p className="text-xs text-slate-400">
                Modular components, typed props, clear documentation, and comprehensive tests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Matrix Section */}
      <section className="space-y-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Expertise Matrix</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Skills & Technical Stack
          </h2>
          <p className="text-slate-400 text-sm mt-1 max-w-xl">
            A breakdown of technologies, frameworks, and tooling I utilize daily.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Frontend Category */}
          <div className="rounded-2xl bg-slate-900/40 border border-slate-800/90 p-6 space-y-4">
            <div className="flex items-center gap-2 text-indigo-400 font-semibold text-base pb-3 border-b border-slate-800">
              <Code className="w-5 h-5" />
              <span>Frontend Development</span>
            </div>
            <div className="space-y-3">
              {skills.frontend.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <span className="text-slate-200 font-medium">{item.name}</span>
                  <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-semibold">
                    {item.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Backend Category */}
          <div className="rounded-2xl bg-slate-900/40 border border-slate-800/90 p-6 space-y-4">
            <div className="flex items-center gap-2 text-cyan-400 font-semibold text-base pb-3 border-b border-slate-800">
              <Server className="w-5 h-5" />
              <span>Backend & Cloud</span>
            </div>
            <div className="space-y-3">
              {skills.backend.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <span className="text-slate-200 font-medium">{item.name}</span>
                  <span className="px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-semibold">
                    {item.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Tools Category */}
          <div className="rounded-2xl bg-slate-900/40 border border-slate-800/90 p-6 space-y-4">
            <div className="flex items-center gap-2 text-purple-400 font-semibold text-base pb-3 border-b border-slate-800">
              <Wrench className="w-5 h-5" />
              <span>DevOps & Tools</span>
            </div>
            <div className="space-y-3">
              {skills.tools.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <span className="text-slate-200 font-medium">{item.name}</span>
                  <span className="px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/20 font-semibold">
                    {item.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Timeline Section */}
      <section className="space-y-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Path</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Work Experience
          </h2>
        </div>

        <div className="relative border-l border-slate-800 pl-6 sm:pl-8 ml-2 sm:ml-4 space-y-8">
          {experience.map((exp, idx) => (
            <div key={idx} className="relative group">
              {/* Dot on line */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-indigo-500 group-hover:bg-indigo-500 transition-colors" />

              <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs text-slate-400">
                  <span className="font-semibold text-cyan-400">{exp.company}</span>
                  <span className="font-mono bg-slate-800/60 px-2 py-0.5 rounded">{exp.period}</span>
                </div>

                <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{exp.description}</p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {exp.skills.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded text-[11px] bg-slate-800 text-slate-300 font-medium"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider">
          <GraduationCap className="w-4 h-4" />
          <span>Education</span>
        </div>

        <div className="space-y-4">
          {education.map((edu, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <h3 className="text-base font-bold text-white">{edu.degree}</h3>
                <p className="text-sm text-cyan-300">{edu.institution}</p>
                <p className="text-xs text-slate-400 max-w-xl">{edu.description}</p>
              </div>
              <span className="shrink-0 font-mono text-xs text-slate-400 bg-slate-800/60 px-3 py-1 rounded-lg">
                {edu.period}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
