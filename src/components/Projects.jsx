import React, { useState } from 'react';
import { ExternalLink, FolderGit2, Info, ArrowUpRight, Sparkles, Wrench, Globe, Code2 } from 'lucide-react';
import { GithubIcon } from './Icons';
import ProjectModal from './ProjectModal';

import smartFarmingImg from '../assets/smart-farming.png';
import businessNewsImg from '../assets/business-news.png';
import currencyConverterImg from '../assets/currency-converter.png';
import passwordGeneratorImg from '../assets/password-generator.png';
import todoListImg from '../assets/todo-list.png';

const projectsData = [
  {
    id: 'smart-farming-assistant',
    title: 'Smart Farming Assistant',
    subtitle: 'Smart Farming Platform',
    category: 'major',
    isLive: true,
    emoji: '🚜',
    image: smartFarmingImg,
    description: 'A smart agriculture-focused website designed to provide useful farming information and smart farming solutions.',
    features: [
      'Tractor comparison module',
      'Farmer-focused information portal',
      'Weather API integration',
      'Responsive UI design',
      'Modern agriculture interface'
    ],
    technologies: ['React.js', 'Tailwind CSS', 'JavaScript', 'API Integration'],
    demoLink: 'https://smart-ai-agriculture-assistant.vercel.app/',
    githubLink: 'https://github.com/balrajsingh9412-spec/Smart-AI-Agriculture-Assistant'
  },
  {
    id: 'currency-converter',
    title: 'Currency Converter',
    subtitle: 'Exchange Rate Calculator',
    category: 'major',
    isLive: true,
    emoji: '💱',
    image: currencyConverterImg,
    description: 'A React-based currency converter that fetches currency exchange information from an API and dynamically converts values between currencies.',
    features: [
      'Multi-currency selection',
      'Live exchange rate API integration',
      'Custom React hook for currency data',
      'Dynamic conversion calculation'
    ],
    technologies: ['React.js', 'JavaScript', 'REST API', 'Tailwind CSS'],
    demoLink: 'https://currency-converter-mu-khaki.vercel.app/',
    githubLink: 'https://github.com/balrajsingh9412-spec/Currency-Converter'
  },
  {
    id: 'todo-list',
    title: 'To-Do List Manager',
    subtitle: 'Task & Productivity App',
    category: 'major',
    isLive: true,
    emoji: '📝',
    image: todoListImg,
    description: 'A clean and efficient task management web app allowing users to add, edit, track and delete daily tasks with local storage state persistence.',
    features: [
      'Task creation & completion toggle',
      'Edit & delete task capability',
      'Local storage data persistence',
      'Filter tasks by status (All, Active, Completed)'
    ],
    technologies: ['React.js', 'Tailwind CSS', 'JavaScript', 'LocalStorage'],
    demoLink: 'https://tododaliy.netlify.app/',
    githubLink: 'https://github.com/balrajsingh9412-spec/TODO-list'
  },
  {
    id: 'password-generator',
    title: 'Random Password Generator',
    subtitle: 'Security & Utility Tool',
    category: 'major',
    isLive: true,
    emoji: '🔐',
    image: passwordGeneratorImg,
    description: 'A simple password generator that creates random passwords using different character sets and custom length.',
    features: [
      'Random password generation algorithm',
      'Character set selection (Symbols, Numbers, Uppercase)',
      'Clean & intuitive interface',
      'One-click copy password functionality'
    ],
    technologies: ['React.js', 'JavaScript', 'Tailwind CSS'],
    demoLink: 'https://password-generator-alpha-vert.vercel.app/',
    githubLink: 'https://github.com/balrajsingh9412-spec/Password_Generator'
  },
  {
    id: 'business-news',
    title: 'Business News Website',
    subtitle: 'Headline Aggregator',
    category: 'minor',
    isLive: false,
    emoji: '📰',
    image: businessNewsImg,
    description: 'A responsive news website project built to fetch and display business headlines using a news API.',
    features: [
      'Real-time API integration',
      'Dynamic news article cards',
      'Responsive grid layout',
      'Fallback images for missing media',
      'Clean & readable UI'
    ],
    technologies: ['React.js', 'Tailwind CSS', 'News API', 'JavaScript'],
    demoLink: '#',
    githubLink: 'https://github.com/balrajsingh9412-spec/Fake-news-API'
  }
];

const ProjectCard = ({ project, onSelect }) => (
  <div className="group bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#252525] hover:border-[#B89535]/50 dark:hover:border-[#DDBE6B]/50 rounded-2xl p-6 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between">
    <div>
      {/* Visual Header Banner */}
      <div className="w-full h-44 rounded-xl bg-[#FAF8F5] dark:bg-[#111111] border border-[#E2DDD5] dark:border-[#252525] relative overflow-hidden group-hover:border-[#B89535]/40 dark:group-hover:border-[#DDBE6B]/40 transition-colors">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center">
            <span className="text-4xl transition-transform duration-300 group-hover:scale-110">
              {project.emoji}
            </span>
            <span className="text-xs font-semibold text-[#B89535] dark:text-[#DDBE6B] mt-2">
              {project.subtitle}
            </span>
          </div>
        )}

        {/* Live / Minor Badge overlay */}
        <div className="absolute bottom-2 left-2 flex items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-md bg-[#111111]/85 backdrop-blur-xs text-[11px] font-semibold text-[#DDBE6B] border border-[#DDBE6B]/30 shadow-xs">
            {project.subtitle}
          </span>
          {project.isLive ? (
            <span className="px-2 py-1 rounded-md bg-emerald-500/90 text-white text-[10px] font-bold shadow-xs">
              Live
            </span>
          ) : (
            <span className="px-2 py-1 rounded-md bg-amber-500/90 text-white text-[10px] font-bold shadow-xs">
              Minor (Non-Live)
            </span>
          )}
        </div>

        {/* Info Badge */}
        <button
          onClick={() => onSelect(project)}
          className="absolute top-3 right-3 p-1.5 rounded-lg bg-white/90 dark:bg-[#161616]/90 backdrop-blur-xs text-[#6E6A60] dark:text-[#9A978F] hover:text-[#B89535] dark:hover:text-[#DDBE6B] border border-[#E2DDD5] dark:border-[#252525] transition-all cursor-pointer shadow-md"
          title="View Project Details"
        >
          <Info className="w-4 h-4" />
        </button>
      </div>

      {/* Card Title & Description */}
      <div className="mt-5 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-[#1A1917] dark:text-[#F2F0E8] group-hover:text-[#B89535] dark:group-hover:text-[#DDBE6B] transition-colors">
            {project.title}
          </h3>
        </div>

        <p className="text-xs text-[#6E6A60] dark:text-[#9A978F] leading-relaxed line-clamp-3">
          {project.description}
        </p>
      </div>

      {/* Technologies List */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-0.5 text-[11px] font-medium rounded-md bg-[#FAF8F5] dark:bg-[#111111] text-[#B89535] dark:text-[#DDBE6B] border border-[#E2DDD5] dark:border-[#252525]"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>

    {/* Action Links */}
    <div className="mt-6 pt-4 border-t border-[#E2DDD5] dark:border-[#252525] flex items-center justify-between gap-3">
      <button
        onClick={() => onSelect(project)}
        className="flex items-center gap-1.5 text-xs font-semibold text-[#6E6A60] dark:text-[#9A978F] hover:text-[#B89535] dark:hover:text-[#DDBE6B] transition-colors cursor-pointer"
      >
        <span>Details</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </button>

      <div className="flex items-center gap-2">
        {project.githubLink && (
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-[#FAF8F5] dark:bg-[#111111] text-[#6E6A60] dark:text-[#9A978F] hover:text-[#B89535] dark:hover:text-[#DDBE6B] border border-[#E2DDD5] dark:border-[#252525] transition-colors"
            title="GitHub Repository"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
        )}

        {project.isLive && project.demoLink !== '#' ? (
          <a
            href={project.demoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#B89535] hover:bg-[#9c7c28] dark:bg-[#DDBE6B] dark:hover:bg-[#c9ab57] text-white dark:text-[#0B0B0B] text-xs font-bold shadow-xs transition-colors cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5 text-white dark:text-[#0B0B0B]" />
            Live Demo
          </a>
        ) : (
          <button
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF8F5] dark:bg-[#111111] border border-[#E2DDD5] dark:border-[#252525] text-[#6E6A60] dark:text-[#9A978F] text-xs font-medium cursor-pointer hover:border-[#B89535]/40 transition-colors"
          >
            <span>Non-Live</span>
          </button>
        )}
      </div>
    </div>
  </div>
);

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'major', 'minor'

  const majorProjects = projectsData.filter((p) => p.category === 'major');
  const minorProjects = projectsData.filter((p) => p.category === 'minor');

  return (
    <section id="projects" className="py-20 bg-[#F2EFE9] dark:bg-[#111111] transition-colors duration-300 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#DDBE6B]/30 text-[#B89535] dark:text-[#DDBE6B] text-xs font-semibold uppercase tracking-wider mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            Portfolio Showcase
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1917] dark:text-[#F2F0E8] tracking-tight">
            Projects & Work
          </h2>
          <p className="text-[#6E6A60] dark:text-[#9A978F] text-sm max-w-xl mt-2">
            Explore my live major applications as well as minor / offline practice projects.
          </p>
          <div className="w-12 h-1 bg-[#B89535] dark:bg-[#DDBE6B] rounded-full mt-3" />
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#252525] shadow-xs">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[#B89535] dark:bg-[#DDBE6B] text-white dark:text-[#0B0B0B] shadow-xs'
                  : 'text-[#6E6A60] dark:text-[#9A978F] hover:text-[#1A1917] dark:hover:text-[#F2F0E8]'
              }`}
            >
              All Projects ({projectsData.length})
            </button>
            <button
              onClick={() => setActiveTab('major')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'major'
                  ? 'bg-[#B89535] dark:bg-[#DDBE6B] text-white dark:text-[#0B0B0B] shadow-xs'
                  : 'text-[#6E6A60] dark:text-[#9A978F] hover:text-[#1A1917] dark:hover:text-[#F2F0E8]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Major (Live) ({majorProjects.length})
            </button>
            <button
              onClick={() => setActiveTab('minor')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'minor'
                  ? 'bg-[#B89535] dark:bg-[#DDBE6B] text-white dark:text-[#0B0B0B] shadow-xs'
                  : 'text-[#6E6A60] dark:text-[#9A978F] hover:text-[#1A1917] dark:hover:text-[#F2F0E8]'
              }`}
            >
              <Wrench className="w-3.5 h-3.5" />
              Minor (Non-Live) ({minorProjects.length})
            </button>
          </div>
        </div>

        {/* Display Content Based on Selected Tab */}
        {activeTab === 'all' && (
          <div className="space-y-16">
            {/* Major Projects Sub-section */}
            <div>
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#E2DDD5] dark:border-[#252525]">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#B89535] dark:text-[#DDBE6B]" />
                  <h3 className="text-xl font-bold text-[#1A1917] dark:text-[#F2F0E8]">
                    Major Projects <span className="text-xs font-normal text-[#6E6A60] dark:text-[#9A978F] ml-2">(Live Web Applications)</span>
                  </h3>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#FAF8F5] dark:bg-[#161616] text-[#B89535] dark:text-[#DDBE6B] border border-[#E2DDD5] dark:border-[#252525]">
                  {majorProjects.length} Deployed
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {majorProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />
                ))}
              </div>
            </div>

            {/* Minor Projects Sub-section */}
            <div>
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#E2DDD5] dark:border-[#252525]">
                <div className="flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-[#B89535] dark:text-[#DDBE6B]" />
                  <h3 className="text-xl font-bold text-[#1A1917] dark:text-[#F2F0E8]">
                    Minor Projects <span className="text-xs font-normal text-[#6E6A60] dark:text-[#9A978F] ml-2">(Non-Live / Practice & Offline)</span>
                  </h3>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                  {minorProjects.length} Project
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {minorProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'major' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {majorProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />
            ))}
          </div>
        )}

        {activeTab === 'minor' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {minorProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />
            ))}
          </div>
        )}

      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Projects;
