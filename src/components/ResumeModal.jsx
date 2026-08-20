import React from 'react';
import { X, Download, Printer, Mail, MapPin, GraduationCap } from 'lucide-react';

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-[#0B0B0B]/85 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#252525] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2DDD5] dark:border-[#252525] bg-[#FAF8F5] dark:bg-[#111111]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#252525] text-[#B89535] dark:text-[#DDBE6B]">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#1A1917] dark:text-[#F2F0E8]">
                Balraj Singh Boparai — Resume Preview
              </h3>
              <p className="text-xs text-[#6E6A60] dark:text-[#9A978F]">
                Front-End Web Developer | Bhai Gurdas Institute of Engineering, Sangrur
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#E2DDD5] dark:border-[#252525] bg-white dark:bg-[#111111] text-[#1A1917] dark:text-[#F2F0E8] hover:border-[#B89535]/50 dark:hover:border-[#DDBE6B]/50 transition-colors"
              title="Print Resume"
            >
              <Printer className="w-3.5 h-3.5 text-[#B89535] dark:text-[#DDBE6B]" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#6E6A60] dark:text-[#9A978F] hover:text-[#1A1917] dark:hover:text-[#F2F0E8] hover:bg-[#FAF8F5] dark:hover:bg-[#252525] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body - Printable Paper */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 bg-[#F2EFE9] dark:bg-[#0B0B0B]">
          <div className="max-w-3xl mx-auto bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#252525] rounded-xl p-8 shadow-sm text-[#1A1917] dark:text-[#F2F0E8]">
            
            {/* Resume Header */}
            <div className="border-b border-[#E2DDD5] dark:border-[#252525] pb-6 mb-6">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#1A1917] dark:text-[#F2F0E8] tracking-tight">
                Balraj Singh Boparai
              </h1>
              <p className="text-[#B89535] dark:text-[#DDBE6B] font-semibold text-base sm:text-lg mt-1">
                Front-End Web Developer (Fresher)
              </p>

              <div className="mt-4 flex flex-wrap gap-4 text-xs text-[#6E6A60] dark:text-[#9A978F]">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#B89535] dark:text-[#DDBE6B]" />
                  Malerkotla, Punjab, India
                </span>
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#B89535] dark:text-[#DDBE6B]" />
                  balrajsingh9412@gmail.com
                </span>
              </div>
            </div>

            {/* Objective */}
            <div className="mb-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#B89535] dark:text-[#DDBE6B] mb-2">
                Professional Objective
              </h2>
              <p className="text-sm leading-relaxed text-[#6E6A60] dark:text-[#9A978F]">
                Passionate and detail-oriented Front-End Web Developer seeking an entry-level position to utilize skills in React.js, JavaScript, and Tailwind CSS to build high-performance, responsive, and visually appealing web applications.
              </p>
            </div>

            {/* Education */}
            <div className="mb-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#B89535] dark:text-[#DDBE6B] mb-3">
                Education
              </h2>
              <div className="bg-[#FAF8F5] dark:bg-[#111111] p-4 rounded-lg border border-[#E2DDD5] dark:border-[#252525]">
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <div>
                    <h3 className="font-semibold text-[#1A1917] dark:text-[#F2F0E8] text-sm">
                      Bhai Gurdas Institute of Engineering & Technology
                    </h3>
                    <p className="text-xs text-[#6E6A60] dark:text-[#9A978F]">
                      Bachelor of Technology in Computer Science & Engineering / IT
                    </p>
                  </div>
                  <span className="text-xs font-medium px-2.5 py-1 rounded bg-white dark:bg-[#161616] text-[#B89535] dark:text-[#DDBE6B] border border-[#E2DDD5] dark:border-[#252525]">
                    Sangrur, Punjab
                  </span>
                </div>
              </div>
            </div>

            {/* Technical Skills */}
            <div className="mb-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#B89535] dark:text-[#DDBE6B] mb-3">
                Technical Skills
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="font-semibold text-[#1A1917] dark:text-[#F2F0E8]">Core Web Tech:</span>
                  <p className="text-[#6E6A60] dark:text-[#9A978F] mt-0.5">HTML5, CSS3, JavaScript (ES6+), Modern React.js</p>
                </div>
                <div>
                  <span className="font-semibold text-[#1A1917] dark:text-[#F2F0E8]">Styling & UI:</span>
                  <p className="text-[#6E6A60] dark:text-[#9A978F] mt-0.5">Tailwind CSS, Responsive Web Design, Flexbox/Grid</p>
                </div>
                <div>
                  <span className="font-semibold text-[#1A1917] dark:text-[#F2F0E8]">Tools & Workflow:</span>
                  <p className="text-[#6E6A60] dark:text-[#9A978F] mt-0.5">Git, GitHub, Vite, npm, VS Code</p>
                </div>
                <div>
                  <span className="font-semibold text-[#1A1917] dark:text-[#F2F0E8]">Architecture:</span>
                  <p className="text-[#6E6A60] dark:text-[#9A978F] mt-0.5">REST APIs Integration, React Router, Component Design</p>
                </div>
              </div>
            </div>

            {/* Key Projects */}
            <div className="mb-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#B89535] dark:text-[#DDBE6B] mb-3">
                Featured Projects
              </h2>
              <div className="space-y-3">
                <div className="border-l-2 border-[#B89535] dark:border-[#DDBE6B] pl-3">
                  <h3 className="font-semibold text-[#1A1917] dark:text-[#F2F0E8] text-sm">
                    Smart Farming Assistant — Smart Agriculture Platform
                  </h3>
                  <p className="text-xs text-[#6E6A60] dark:text-[#9A978F] mt-0.5">
                    React.js, Tailwind CSS, Weather REST API | Tractor comparison module & farmer dashboard.
                  </p>
                </div>
                <div className="border-l-2 border-[#B89535] dark:border-[#DDBE6B] pl-3">
                  <h3 className="font-semibold text-[#1A1917] dark:text-[#F2F0E8] text-sm">
                    Business News Application
                  </h3>
                  <p className="text-xs text-[#6E6A60] dark:text-[#9A978F] mt-0.5">
                    React.js, Tailwind CSS, News API | Live headline feed with fallback images and dynamic filtering.
                  </p>
                </div>
                <div className="border-l-2 border-[#B89535] dark:border-[#DDBE6B] pl-3">
                  <h3 className="font-semibold text-[#1A1917] dark:text-[#F2F0E8] text-sm">
                    Dynamic Currency Converter
                  </h3>
                  <p className="text-xs text-[#6E6A60] dark:text-[#9A978F] mt-0.5">
                    React.js, Exchange API, Custom Hooks | Real-time currency conversions.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-[#E2DDD5] dark:border-[#252525] bg-[#FAF8F5] dark:bg-[#111111] flex justify-between items-center">
          <span className="text-xs text-[#6E6A60] dark:text-[#9A978F]">
            Balraj Singh Boparai Portfolio Resume
          </span>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-[#B89535] hover:bg-[#9c7c28] dark:bg-[#DDBE6B] dark:hover:bg-[#c9ab57] text-white dark:text-[#0B0B0B] rounded-xl text-xs font-bold shadow-xs transition-colors"
          >
            <Download className="w-4 h-4 text-white dark:text-[#0B0B0B]" />
            Download PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;
