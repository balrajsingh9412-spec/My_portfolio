import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E2DDD5] dark:border-[#252525] bg-white dark:bg-[#0B0B0B] py-10 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Copyright */}
        <div className="text-center sm:text-left">
          <p className="text-xs text-[#6E6A60] dark:text-[#9A978F] font-medium">
            © 2026 Balraj Singh Boparai. All rights reserved.
          </p>
          <p className="text-[11px] text-[#6E6A60]/80 dark:text-[#9A978F]/80 mt-0.5">
            Built with React.js, Tailwind CSS & Interactive Robot Assistant 🤖
          </p>
        </div>

        {/* Social Links & Back to top */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4 text-[#6E6A60] dark:text-[#9A978F]">
            <a
              href="https://github.com/balrajsingh9412-spec"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#B89535] dark:hover:text-[#DDBE6B] transition-colors text-xs font-semibold flex items-center gap-1"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <span className="text-[#E2DDD5] dark:text-[#252525]">|</span>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#B89535] dark:hover:text-[#DDBE6B] transition-colors text-xs font-semibold flex items-center gap-1"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <span className="text-[#E2DDD5] dark:text-[#252525]">|</span>
            <a
              href="mailto:balrajsingh9412@gmail.com"
              className="hover:text-[#B89535] dark:hover:text-[#DDBE6B] transition-colors text-xs font-semibold flex items-center gap-1"
            >
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </a>
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="p-2.5 rounded-full bg-[#FAF8F5] dark:bg-[#161616] text-[#6E6A60] dark:text-[#9A978F] hover:text-[#B89535] dark:hover:text-[#DDBE6B] border border-[#E2DDD5] dark:border-[#252525] transition-all shadow-xs cursor-pointer"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
