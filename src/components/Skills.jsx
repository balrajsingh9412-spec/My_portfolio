import React from 'react';
import { 
  Code2, 
  Palette, 
  FileCode, 
  Atom, 
  Boxes, 
  GitBranch, 
  Route, 
  Globe2, 
  Zap, 
  Server, 
  Smartphone 
} from 'lucide-react';
import { GithubIcon } from './Icons';

const skillsList = [
  {
    name: 'HTML5',
    category: 'Core Frontend',
    icon: Code2,
    description: 'Semantic markup, accessibility & structured web standards'
  },
  {
    name: 'CSS3',
    category: 'Core Frontend',
    icon: Palette,
    description: 'Flexbox, Grid, keyframe animations & modern styling'
  },
  {
    name: 'JavaScript',
    category: 'Language',
    icon: FileCode,
    description: 'ES6+ syntax, Async/Await, DOM manipulation & ES Modules'
  },
  {
    name: 'React.js',
    category: 'Framework / Library',
    icon: Atom,
    description: 'Functional components, Hooks, State Management & JSX'
  },
  {
    name: 'Tailwind CSS',
    category: 'CSS Framework',
    icon: Boxes,
    description: 'Utility-first CSS, dark mode design systems & responsive layouts'
  },
  {
    name: 'Git',
    category: 'Version Control',
    icon: GitBranch,
    description: 'Branching strategies, commits, merging & repository history'
  },
  {
    name: 'GitHub',
    category: 'Platform',
    icon: GithubIcon,
    description: 'Code hosting, pull requests, project management & pages'
  },
  {
    name: 'React Router',
    category: 'Navigation',
    icon: Route,
    description: 'Client-side routing, dynamic paths & nested routes'
  },
  {
    name: 'REST APIs',
    category: 'Data Fetching',
    icon: Globe2,
    description: 'Fetch API, JSON processing, HTTP methods & data integration'
  },
  {
    name: 'Vite',
    category: 'Build Tool',
    icon: Zap,
    description: 'Next-generation fast dev server & bundle optimization'
  },
  {
    name: 'Node.js / npm',
    category: 'Ecosystem',
    icon: Server,
    description: 'Package management, scripts & basic runtime concepts'
  },
  {
    name: 'Responsive Design',
    category: 'UI/UX Pattern',
    icon: Smartphone,
    description: 'Mobile-first breakpoints, touch targets & adaptive layouts'
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-[#FAF8F5] dark:bg-[#0B0B0B] transition-colors duration-300 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#DDBE6B]/30 text-[#B89535] dark:text-[#DDBE6B] text-xs font-semibold uppercase tracking-wider mb-3">
            <Zap className="w-3.5 h-3.5" />
            Technical Stack
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1917] dark:text-[#F2F0E8] tracking-tight">
            Skills & Competencies
          </h2>
          <p className="text-[#6E6A60] dark:text-[#9A978F] text-sm max-w-xl mt-2">
            Technologies and tools I work with to build performant and beautiful web experiences.
          </p>
          <div className="w-12 h-1 bg-[#B89535] dark:bg-[#DDBE6B] rounded-full mt-3" />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {skillsList.map((skill) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.name}
                className="group relative bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#252525] hover:border-[#B89535]/50 dark:hover:border-[#DDBE6B]/50 rounded-2xl p-5 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    {/* Skill Icon */}
                    <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] dark:bg-[#111111] border border-[#E2DDD5] dark:border-[#252525] flex items-center justify-center text-[#B89535] dark:text-[#DDBE6B] group-hover:scale-110 group-hover:border-[#B89535]/50 dark:group-hover:border-[#DDBE6B]/50 transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    {/* Category pill */}
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FAF8F5] dark:bg-[#111111] text-[#6E6A60] dark:text-[#9A978F] border border-[#E2DDD5] dark:border-[#252525]">
                      {skill.category}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#1A1917] dark:text-[#F2F0E8] group-hover:text-[#B89535] dark:group-hover:text-[#DDBE6B] transition-colors">
                    {skill.name}
                  </h3>

                  <p className="text-xs text-[#6E6A60] dark:text-[#9A978F] mt-1.5 leading-relaxed">
                    {skill.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E2DDD5] dark:border-[#252525] flex items-center justify-between text-[11px] text-[#6E6A60] dark:text-[#9A978F]">
                  <span>Proficiency</span>
                  <span className="font-semibold text-[#B89535] dark:text-[#DDBE6B]">Ready</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Skills;
