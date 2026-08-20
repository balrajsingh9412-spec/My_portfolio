import React from 'react';
import { X, ExternalLink, CheckCircle2, Layers, Cpu } from 'lucide-react';
import { GithubIcon } from './Icons';

const ProjectModal = ({ project, isOpen, onClose }) => {
  if (!isOpen || !project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-[#0B0B0B]/85 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#252525] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2DDD5] dark:border-[#252525] bg-[#FAF8F5] dark:bg-[#111111]">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{project.emoji}</span>
            <div>
              <h3 className="text-lg font-bold text-[#1A1917] dark:text-[#F2F0E8]">
                {project.title}
              </h3>
              <p className="text-xs text-[#B89535] dark:text-[#DDBE6B] font-medium">
                {project.subtitle}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#6E6A60] dark:text-[#9A978F] hover:text-[#1A1917] dark:hover:text-[#F2F0E8] hover:bg-[#FAF8F5] dark:hover:bg-[#252525] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Banner Graphic / Screenshot */}
          <div className="w-full h-52 sm:h-60 rounded-xl bg-[#FAF8F5] dark:bg-[#111111] border border-[#E2DDD5] dark:border-[#252525] relative overflow-hidden flex items-center justify-center">
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="flex flex-col items-center justify-center p-6 text-center">
                <span className="text-4xl mb-2">{project.emoji}</span>
                <h4 className="font-bold text-[#1A1917] dark:text-[#F2F0E8] text-lg">
                  {project.title}
                </h4>
                <p className="text-xs text-[#6E6A60] dark:text-[#9A978F] max-w-md mt-1">
                  Interactive Web Application built by Balraj Singh Boparai
                </p>
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs font-bold text-[#6E6A60] dark:text-[#9A978F] uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#B89535] dark:text-[#DDBE6B]" />
              Project Overview
            </h4>
            <p className="text-sm text-[#1A1917] dark:text-[#F2F0E8] leading-relaxed bg-[#FAF8F5] dark:bg-[#111111] p-4 rounded-xl border border-[#E2DDD5] dark:border-[#252525]">
              {project.description}
            </p>
          </div>

          {/* Key Features */}
          <div>
            <h4 className="text-xs font-bold text-[#6E6A60] dark:text-[#9A978F] uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#B89535] dark:text-[#DDBE6B]" />
              Key Features
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 text-xs font-medium text-[#1A1917] dark:text-[#F2F0E8] bg-[#FAF8F5] dark:bg-[#111111] p-2.5 rounded-lg border border-[#E2DDD5] dark:border-[#252525]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B89535] dark:bg-[#DDBE6B] shrink-0" />
                  {feature}
                </div>
              ))}
            </div>
          </div>

          {/* Technologies Used */}
          <div>
            <h4 className="text-xs font-bold text-[#6E6A60] dark:text-[#9A978F] uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-[#B89535] dark:text-[#DDBE6B]" />
              Technologies & Tools
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-semibold rounded-lg bg-[#FAF8F5] dark:bg-[#111111] text-[#B89535] dark:text-[#DDBE6B] border border-[#B89535]/30 dark:border-[#DDBE6B]/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Footer Buttons */}
        <div className="px-6 py-4 border-t border-[#E2DDD5] dark:border-[#252525] bg-[#FAF8F5] dark:bg-[#111111] flex items-center justify-between">
          <a
            href={project.githubLink || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#E2DDD5] dark:border-[#252525] hover:border-[#B89535]/50 dark:hover:border-[#DDBE6B]/50 text-[#1A1917] dark:text-[#F2F0E8] text-xs font-semibold transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            View Source Code
          </a>

          {project.isLive && project.demoLink !== '#' ? (
            <a
              href={project.demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#B89535] hover:bg-[#9c7c28] dark:bg-[#DDBE6B] dark:hover:bg-[#c9ab57] text-white dark:text-[#0B0B0B] text-xs font-bold shadow-xs transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-white dark:text-[#0B0B0B]" />
              Live Demo
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30 text-xs font-semibold">
              Minor Project (Non-Live)
            </span>
          )}
        </div>

      </div>
    </div>
  );
};

export default ProjectModal;
