import React, { useState } from 'react';
import { ArrowDown, Download, Mail, Sparkles, Terminal, FileCode, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import ResumeModal from './ResumeModal';

const Hero = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText('balrajsingh9412@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="home" className="relative min-h-[90vh] pt-32 pb-20 flex items-center overflow-hidden bg-[#FAF8F5] dark:bg-[#0B0B0B] transition-colors duration-300">
      {/* Subtle Champagne Gold Glow Spheres */}
      <div className="absolute top-20 left-1/4 w-80 h-80 bg-[#B89535]/10 dark:bg-[#DDBE6B]/5 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-[#B89535]/10 dark:bg-[#DDBE6B]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Intro Details */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E2DDD5] dark:border-[#DDBE6B]/30 bg-[#F2EFE9] dark:bg-[#111111] text-[#B89535] dark:text-[#DDBE6B] text-xs font-semibold tracking-wide">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B89535] dark:bg-[#DDBE6B] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B89535] dark:bg-[#DDBE6B]"></span>
              </span>
              Available for Front-End Roles & Internships
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1A1917] dark:text-[#F2F0E8] tracking-tight leading-[1.15]">
                Hi, I'm{' '}
                <span className="gold-gradient-text">
                  Balraj Singh Boparai
                </span>
              </h1>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#B89535] dark:text-[#DDBE6B]">
                Front-End Web Developer
              </h2>
            </div>

            {/* Short Bio Quote */}
            <p className="text-base sm:text-lg text-[#6E6A60] dark:text-[#9A978F] max-w-xl leading-relaxed font-normal">
              I build modern, responsive and interactive web applications using React, JavaScript, Tailwind CSS and modern web technologies.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#B89535] hover:bg-[#9c7c28] dark:bg-[#DDBE6B] dark:hover:bg-[#c9ab57] text-white dark:text-[#0B0B0B] font-bold text-sm shadow-md transition-all duration-300 hover:-translate-y-0.5"
              >
                View My Projects
                <ArrowDown className="w-4 h-4 text-white dark:text-[#0B0B0B]" />
              </a>

              <button
                onClick={() => setIsResumeOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-[#111111] border border-[#E2DDD5] dark:border-[#252525] hover:border-[#B89535]/50 dark:hover:border-[#DDBE6B]/50 text-[#1A1917] dark:text-[#F2F0E8] font-semibold text-sm shadow-xs transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#B89535] dark:text-[#DDBE6B]" />
                Download Resume
              </button>
            </div>

            {/* Social Icons & Email */}
            <div className="flex items-center gap-4 pt-4 border-t border-[#E2DDD5] dark:border-[#252525] w-full max-w-md">
              <a
                href="https://github.com/balrajsingh9412-spec"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white dark:bg-[#111111] border border-[#E2DDD5] dark:border-[#252525] text-[#6E6A60] dark:text-[#9A978F] hover:text-[#B89535] dark:hover:text-[#DDBE6B] hover:border-[#B89535]/40 dark:hover:border-[#DDBE6B]/40 transition-all duration-200 hover:scale-105"
                title="GitHub Profile"
              >
                <GithubIcon className="w-5 h-5" />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white dark:bg-[#111111] border border-[#E2DDD5] dark:border-[#252525] text-[#6E6A60] dark:text-[#9A978F] hover:text-[#B89535] dark:hover:text-[#DDBE6B] hover:border-[#B89535]/40 dark:hover:border-[#DDBE6B]/40 transition-all duration-200 hover:scale-105"
                title="LinkedIn Profile"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>

              <button
                onClick={handleCopyEmail}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#111111] border border-[#E2DDD5] dark:border-[#252525] text-[#6E6A60] dark:text-[#9A978F] hover:text-[#B89535] dark:hover:text-[#DDBE6B] hover:border-[#B89535]/40 dark:hover:border-[#DDBE6B]/40 transition-all duration-200 text-xs font-medium cursor-pointer"
                title="Copy Email Address"
              >
                {copiedEmail ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#B89535] dark:text-[#DDBE6B]" />
                    <span className="text-[#B89535] dark:text-[#DDBE6B] font-semibold">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4 text-[#6E6A60] dark:text-[#9A978F]" />
                    <span>balrajsingh9412@gmail.com</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Minimal Developer Code Window Graphic */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-md bg-[#111111] rounded-2xl border border-[#252525] shadow-2xl overflow-hidden animate-float">
              
              {/* Window Header Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#0B0B0B] border-b border-[#252525]">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#252525] border border-[#DDBE6B]/40 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-[#252525] border border-[#DDBE6B]/40 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-[#252525] border border-[#DDBE6B]/40 inline-block" />
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#9A978F] font-mono">
                  <FileCode className="w-3.5 h-3.5 text-[#DDBE6B]" />
                  DeveloperProfile.jsx
                </div>
                <Sparkles className="w-4 h-4 text-[#DDBE6B] opacity-80" />
              </div>

              {/* Code Snippet Area */}
              <div className="p-5 font-mono text-xs leading-relaxed text-[#F2F0E8] overflow-x-auto space-y-2">
                <div>
                  <span className="text-[#DDBE6B]">const</span>{' '}
                  <span className="text-[#F2F0E8]">developer</span> = {'{'}
                </div>
                <div className="pl-4">
                  <span className="text-[#9A978F]">name</span>:{' '}
                  <span className="text-[#DDBE6B]">'Balraj Singh Boparai'</span>,
                </div>
                <div className="pl-4">
                  <span className="text-[#9A978F]">role</span>:{' '}
                  <span className="text-[#DDBE6B]">'Front-End Developer'</span>,
                </div>
                <div className="pl-4">
                  <span className="text-[#9A978F]">institute</span>:{' '}
                  <span className="text-[#DDBE6B]">'BGIET, Sangrur'</span>,
                </div>
                <div className="pl-4">
                  <span className="text-[#9A978F]">experience</span>:{' '}
                  <span className="text-[#DDBE6B]">'Fresher'</span>,
                </div>
                <div className="pl-4">
                  <span className="text-[#9A978F]">techStack</span>: [
                </div>
                <div className="pl-8 text-[#9A978F]">
                  'React.js', 'JavaScript', 'Tailwind CSS', 'REST APIs', 'Git'
                </div>
                <div className="pl-4">],</div>
                <div className="pl-4">
                  <span className="text-[#9A978F]">passion</span>:{' '}
                  <span className="text-[#DDBE6B]">'Building clean, responsive UI'</span>
                </div>
                <div>{'}'};</div>

                <div className="pt-2 flex items-center gap-2 text-[#9A978F] text-[11px] border-t border-[#252525]">
                  <Terminal className="w-3.5 h-3.5 text-[#DDBE6B]" />
                  <span>Ready to compile next big idea...</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Resume Modal */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </section>
  );
};

export default Hero;
