import React from 'react';
import { GraduationCap, MapPin, Calendar, BookOpen, CheckCircle2 } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-[#FAF8F5] dark:bg-[#0B0B0B] transition-colors duration-300 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#DDBE6B]/30 text-[#B89535] dark:text-[#DDBE6B] text-xs font-semibold uppercase tracking-wider mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            Academic Background
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1917] dark:text-[#F2F0E8] tracking-tight">
            Education & Qualifications
          </h2>
          <p className="text-[#6E6A60] dark:text-[#9A978F] text-sm max-w-xl mt-2">
            Formal education foundation in Computer Science & Engineering.
          </p>
          <div className="w-12 h-1 bg-[#B89535] dark:bg-[#DDBE6B] rounded-full mt-3" />
        </div>

        {/* Education Timeline Content */}
        <div className="max-w-3xl mx-auto">
          <div className="relative border-l-2 border-[#B89535]/30 dark:border-[#DDBE6B]/30 pl-6 sm:pl-8 space-y-8">
            
            {/* Degree Card */}
            <div className="relative group bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#252525] hover:border-[#B89535]/40 dark:hover:border-[#DDBE6B]/40 rounded-2xl p-6 sm:p-8 shadow-xs transition-all">
              
              {/* Timeline Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-7 w-5 h-5 rounded-full bg-[#B89535] dark:bg-[#DDBE6B] border-4 border-[#FAF8F5] dark:border-[#0B0B0B] shadow-sm" />

              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8F5] dark:bg-[#111111] border border-[#E2DDD5] dark:border-[#DDBE6B]/30 text-[#B89535] dark:text-[#DDBE6B] text-xs font-bold">
                  <Calendar className="w-3.5 h-3.5" />
                  Engineering Graduate (Fresher)
                </span>
                <span className="flex items-center gap-1 text-xs text-[#6E6A60] dark:text-[#9A978F] font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#B89535] dark:text-[#DDBE6B]" />
                  Sangrur, Punjab
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#1A1917] dark:text-[#F2F0E8]">
                Bhai Gurdas Institute of Engineering & Technology (BGIET)
              </h3>

              <p className="text-sm font-semibold text-[#B89535] dark:text-[#DDBE6B] mt-1">
                Bachelor of Technology in Computer Science & Engineering / IT
              </p>

              <p className="text-xs text-[#6E6A60] dark:text-[#9A978F] mt-3 leading-relaxed">
                Focused on software development principles, algorithms, data structures, web technologies, and database management systems. Built multiple frontend web projects and learned industry standard tools.
              </p>

              {/* Core Coursework Badges */}
              <div className="mt-5 pt-4 border-t border-[#E2DDD5] dark:border-[#252525]">
                <h4 className="text-xs font-bold text-[#6E6A60] dark:text-[#9A978F] uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#B89535] dark:text-[#DDBE6B]" />
                  Key Coursework & Focus Areas:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Web Engineering & React',
                    'Data Structures & Algorithms',
                    'Object Oriented Programming',
                    'Database Management (DBMS)',
                    'Software Engineering',
                    'Computer Networks'
                  ].map((course) => (
                    <span
                      key={course}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#FAF8F5] dark:bg-[#111111] text-[#1A1917] dark:text-[#F2F0E8] text-xs font-medium border border-[#E2DDD5] dark:border-[#252525]"
                    >
                      <CheckCircle2 className="w-3 h-3 text-[#B89535] dark:text-[#DDBE6B]" />
                      {course}
                    </span>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Education;
