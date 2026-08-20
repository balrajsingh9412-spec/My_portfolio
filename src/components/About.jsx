import React from 'react';
import { User, GraduationCap, Briefcase, Award, CheckCircle2, Code2 } from 'lucide-react';

const coreTechs = [
  'HTML5',
  'CSS3',
  'JavaScript (ES6+)',
  'React.js',
  'Tailwind CSS',
  'REST APIs',
  'Git & GitHub'
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-[#F2EFE9] dark:bg-[#111111] transition-colors duration-300 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#DDBE6B]/30 text-[#B89535] dark:text-[#DDBE6B] text-xs font-semibold uppercase tracking-wider mb-3">
            <User className="w-3.5 h-3.5" />
            Get to Know Me
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1917] dark:text-[#F2F0E8] tracking-tight">
            About Me
          </h2>
          <div className="w-12 h-1 bg-[#B89535] dark:bg-[#DDBE6B] rounded-full mt-3" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Bio Paragraph */}
          <div className="lg:col-span-7 bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#252525] hover:border-[#B89535]/40 dark:hover:border-[#DDBE6B]/30 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col justify-between transition-colors">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1A1917] dark:text-[#F2F0E8] flex items-center gap-2">
                <Code2 className="w-5 h-5 text-[#B89535] dark:text-[#DDBE6B]" />
                Crafting Modern Web Experiences
              </h3>
              <p className="text-[#6E6A60] dark:text-[#9A978F] leading-relaxed text-base">
                I'm Balraj Singh Boparai, a passionate Front-End Developer and fresher focused on building modern and responsive web applications. I enjoy turning ideas into clean, interactive and user-friendly interfaces.
              </p>
              <p className="text-[#6E6A60] dark:text-[#9A978F] leading-relaxed text-base">
                As a graduate from Bhai Gurdas Institute of Engineering, Sangrur, I combine fundamental engineering concepts with hands-on practice in React.js, modern JavaScript, and Tailwind CSS to deliver optimized frontend code.
              </p>
            </div>

            {/* Core Tech Pills */}
            <div className="pt-6 border-t border-[#E2DDD5] dark:border-[#252525] mt-6">
              <h4 className="text-xs font-bold text-[#6E6A60] dark:text-[#9A978F] uppercase tracking-wider mb-3">
                Core Stack I Work With:
              </h4>
              <div className="flex flex-wrap gap-2">
                {coreTechs.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#FAF8F5] dark:bg-[#111111] text-[#1A1917] dark:text-[#F2F0E8] text-xs font-medium border border-[#E2DDD5] dark:border-[#252525]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#B89535] dark:text-[#DDBE6B]" />
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Information Card */}
          <div className="lg:col-span-5 bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#252525] hover:border-[#B89535]/40 dark:hover:border-[#DDBE6B]/30 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col justify-center space-y-6 transition-colors">
            <h3 className="text-lg font-bold text-[#1A1917] dark:text-[#F2F0E8] pb-3 border-b border-[#E2DDD5] dark:border-[#252525]">
              Quick Information
            </h3>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[#FAF8F5] dark:bg-[#111111] text-[#B89535] dark:text-[#DDBE6B] border border-[#E2DDD5] dark:border-[#252525] shrink-0">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-[#6E6A60] dark:text-[#9A978F] uppercase tracking-wide font-medium block">
                    Full Name
                  </span>
                  <span className="font-semibold text-[#1A1917] dark:text-[#F2F0E8]">
                    Balraj Singh Boparai
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[#FAF8F5] dark:bg-[#111111] text-[#B89535] dark:text-[#DDBE6B] border border-[#E2DDD5] dark:border-[#252525] shrink-0">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-[#6E6A60] dark:text-[#9A978F] uppercase tracking-wide font-medium block">
                    Role
                  </span>
                  <span className="font-semibold text-[#1A1917] dark:text-[#F2F0E8]">
                    Front-End Developer
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[#FAF8F5] dark:bg-[#111111] text-[#B89535] dark:text-[#DDBE6B] border border-[#E2DDD5] dark:border-[#252525] shrink-0">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-[#6E6A60] dark:text-[#9A978F] uppercase tracking-wide font-medium block">
                    Education
                  </span>
                  <span className="font-semibold text-[#1A1917] dark:text-[#F2F0E8]">
                    Bhai Gurdas Institute of Engineering, Sangrur
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[#FAF8F5] dark:bg-[#111111] text-[#B89535] dark:text-[#DDBE6B] border border-[#E2DDD5] dark:border-[#252525] shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-[#6E6A60] dark:text-[#9A978F] uppercase tracking-wide font-medium block">
                    Experience Status
                  </span>
                  <span className="inline-block px-2.5 py-0.5 mt-0.5 rounded-md bg-[#FAF8F5] dark:bg-[#111111] text-[#B89535] dark:text-[#DDBE6B] font-semibold text-xs border border-[#B89535]/30 dark:border-[#DDBE6B]/30">
                    Fresher / Open for Hire
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
