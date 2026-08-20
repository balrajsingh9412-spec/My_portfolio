import React, { useState, useEffect, useRef } from 'react';
import { Bot, X, Send, Sparkles, ChevronRight } from 'lucide-react';

const predefinedQA = [
  {
    question: "Who is Balraj?",
    answer: "Balraj Singh Boparai is a passionate Front-End Web Developer and fresher from Bhai Gurdas Institute of Engineering, Sangrur (BGIET). He specializes in React.js, JavaScript, and Tailwind CSS to build clean, responsive, and user-friendly web applications.",
    actionLink: "#about",
    actionLabel: "Scroll to About Me"
  },
  {
    question: "What are his skills?",
    answer: "Balraj works proficiently with HTML, CSS, JavaScript (ES6+), React.js, Tailwind CSS, REST APIs, Git & GitHub, React Router, Vite, Node.js/npm, and Responsive Web Design.",
    actionLink: "#skills",
    actionLabel: "View Skill Cards"
  },
  {
    question: "What projects has he built?",
    answer: "Balraj has built 5 impressive applications: Smart Farming Assistant (Smart farming platform with weather API), Business News Website (Live news API feed), Currency Converter (Real-time exchange API), To-Do List Manager (Local Storage app), and a Random Password Generator.",
    actionLink: "#projects",
    actionLabel: "Explore Featured Projects"
  },
  {
    question: "What technologies does he use?",
    answer: "His primary front-end stack includes React.js, Tailwind CSS, JavaScript (ES6+), HTML5, CSS3, RESTful APIs, Vite, and Git for version control.",
    actionLink: "#skills",
    actionLabel: "Check Technology Stack"
  },
  {
    question: "Is he a fresher?",
    answer: "Yes! Balraj is a motivated fresher graduate ready to kickstart his career as a Front-End Developer. He brings strong fundamental knowledge, quick learning ability, and hands-on project experience.",
    actionLink: "#education",
    actionLabel: "View Academic Background"
  },
  {
    question: "How can I contact him?",
    answer: "You can reach out to Balraj via email at balrajsingh9412@gmail.com, or connect with him on LinkedIn and GitHub. You can also send a direct message using the Contact section on this page!",
    actionLink: "#contact",
    actionLabel: "Go to Contact Form"
  },
  {
    question: "Tell me about Smart Farming Assistant",
    answer: "Smart Farming Assistant is one of Balraj's flagship projects—a smart agriculture web platform featuring tractor comparisons, farmer information portals, responsive UI, and live Weather API integration.",
    actionLink: "#projects",
    actionLabel: "View Smart Farming Assistant Details"
  }
];

const RobotAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hello! 👋 I'm Balraj's personal portfolio assistant. Ask me anything about his skills, projects, education or experience!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [customInput, setCustomInput] = useState('');
  
  // Pupil cursor tracking coordinates
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const robotRef = useRef(null);
  const chatBottomRef = useRef(null);

  // Mouse tracking logic for Robot Eyes
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!robotRef.current) return;
      const rect = robotRef.current.getBoundingClientRect();
      const robotCenterX = rect.left + rect.width / 2;
      const robotCenterY = rect.top + rect.height / 2;

      const deltaX = e.clientX - robotCenterX;
      const deltaY = e.clientY - robotCenterY;
      const distance = Math.hypot(deltaX, deltaY);

      const maxDisplacement = 4.5;
      const angle = Math.atan2(deltaY, deltaX);

      const displacement = Math.min(distance / 50, maxDisplacement);
      const pupilX = Math.cos(angle) * displacement;
      const pupilY = Math.sin(angle) * displacement;

      setPupilOffset({ x: pupilX, y: pupilY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Auto-scroll chat box to bottom
  useEffect(() => {
    if (isOpen) {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  const handleAskQuestion = (qaItem) => {
    if (isTyping) return;

    const userMsg = {
      sender: 'user',
      text: qaItem.question,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const botMsg = {
        sender: 'bot',
        text: qaItem.answer,
        actionLink: qaItem.actionLink,
        actionLabel: qaItem.actionLabel,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 700);
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (!customInput.trim() || isTyping) return;

    const query = customInput.trim().toLowerCase();
    setCustomInput('');

    const matched = predefinedQA.find((item) =>
      query.includes(item.question.toLowerCase()) ||
      item.question.toLowerCase().includes(query) ||
      (query.includes('skill') && item.question.includes('skills')) ||
      (query.includes('project') && item.question.includes('projects')) ||
      (query.includes('education') && item.question.includes('fresher')) ||
      (query.includes('contact') && item.question.includes('contact')) ||
      (query.includes('who') && item.question.includes('Who'))
    );

    const userMsg = {
      sender: 'user',
      text: customInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      let botAnswerText = "I'm not completely sure about that specific detail, but I can tell you all about Balraj's front-end skills, featured projects, or education!";
      let actionLink = "#skills";
      let actionLabel = "Explore Skills";

      if (matched) {
        botAnswerText = matched.answer;
        actionLink = matched.actionLink;
        actionLabel = matched.actionLabel;
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: botAnswerText,
          actionLink,
          actionLabel,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end pointer-events-none">
      
      {/* Interactive Chat Panel */}
      {isOpen && (
        <div className="pointer-events-auto mb-4 w-[92vw] sm:w-[380px] max-h-[520px] bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#252525] rounded-3xl shadow-2xl overflow-hidden flex flex-col transition-all duration-300 animate-fadeIn">
          
          {/* Header */}
          <div className="p-4 bg-[#FAF8F5] dark:bg-[#111111] border-b border-[#E2DDD5] dark:border-[#252525] text-[#1A1917] dark:text-[#F2F0E8] flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#DDBE6B]/30 flex items-center justify-center">
                <Bot className="w-5 h-5 text-[#B89535] dark:text-[#DDBE6B]" />
              </div>
              <div>
                <h3 className="font-bold text-sm leading-tight text-[#1A1917] dark:text-[#F2F0E8]">Balraj's AI Assistant</h3>
                <div className="flex items-center gap-1.5 text-[11px] text-[#6E6A60] dark:text-[#9A978F]">
                  <span className="w-2 h-2 rounded-full bg-[#B89535] dark:bg-[#DDBE6B] animate-pulse" />
                  <span>Online | Portfolio Assistant</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-xl bg-white dark:bg-[#161616] hover:bg-[#FAF8F5] dark:hover:bg-[#252525] transition-colors text-[#6E6A60] dark:text-[#9A978F] hover:text-[#1A1917] dark:hover:text-[#F2F0E8] cursor-pointer border border-[#E2DDD5] dark:border-[#252525]"
              title="Close Assistant"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-[#FAF8F5] dark:bg-[#0B0B0B] text-xs">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#B89535] dark:bg-[#DDBE6B] text-white dark:text-[#0B0B0B] font-medium rounded-br-xs shadow-xs'
                      : 'bg-white dark:bg-[#161616] text-[#1A1917] dark:text-[#F2F0E8] rounded-bl-xs border border-[#E2DDD5] dark:border-[#252525] shadow-xs'
                  }`}
                >
                  <p>{msg.text}</p>

                  {/* Action Link Button if provided */}
                  {msg.actionLink && (
                    <a
                      href={msg.actionLink}
                      onClick={() => setIsOpen(false)}
                      className="mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FAF8F5] dark:bg-[#111111] text-[#B89535] dark:text-[#DDBE6B] hover:bg-[#F2EFE9] dark:hover:bg-[#252525] text-[11px] font-semibold transition-colors block border border-[#E2DDD5] dark:border-[#DDBE6B]/30"
                    >
                      <span>{msg.actionLabel}</span>
                      <ChevronRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
                <span className="text-[10px] text-[#6E6A60] dark:text-[#9A978F] mt-1 px-1">
                  {msg.timestamp}
                </span>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-start gap-2">
                <div className="p-3 bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#252525] rounded-2xl rounded-bl-xs flex items-center gap-1.5 shadow-xs">
                  <span className="w-2 h-2 bg-[#B89535] dark:bg-[#DDBE6B] rounded-full typing-dot" />
                  <span className="w-2 h-2 bg-[#B89535] dark:bg-[#DDBE6B] rounded-full typing-dot" />
                  <span className="w-2 h-2 bg-[#B89535] dark:bg-[#DDBE6B] rounded-full typing-dot" />
                </div>
              </div>
            )}
            <div ref={chatBottomRef} />
          </div>

          {/* Quick Questions Suggestions */}
          <div className="p-3 bg-[#FAF8F5] dark:bg-[#111111] border-t border-[#E2DDD5] dark:border-[#252525]">
            <span className="text-[10px] font-semibold text-[#6E6A60] dark:text-[#9A978F] uppercase tracking-wider block mb-2 px-1">
              Suggested Questions:
            </span>
            <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
              {predefinedQA.map((qa) => (
                <button
                  key={qa.question}
                  onClick={() => handleAskQuestion(qa)}
                  disabled={isTyping}
                  className="px-2.5 py-1 rounded-xl bg-white dark:bg-[#161616] hover:bg-[#F2EFE9] dark:hover:bg-[#252525] text-[#6E6A60] dark:text-[#9A978F] hover:text-[#B89535] dark:hover:text-[#DDBE6B] text-[11px] font-medium border border-[#E2DDD5] dark:border-[#252525] transition-colors text-left disabled:opacity-50 cursor-pointer"
                >
                  {qa.question}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Input Form */}
          <form
            onSubmit={handleCustomSubmit}
            className="p-3 bg-white dark:bg-[#0B0B0B] border-t border-[#E2DDD5] dark:border-[#252525] flex items-center gap-2"
          >
            <input
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="Ask about Balraj's skills, projects..."
              className="flex-1 px-3.5 py-2 rounded-xl bg-[#FAF8F5] dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#252525] text-xs text-[#1A1917] dark:text-[#F2F0E8] focus:outline-none focus:border-[#B89535] dark:focus:border-[#DDBE6B]"
            />
            <button
              type="submit"
              disabled={!customInput.trim() || isTyping}
              className="p-2 rounded-xl bg-[#B89535] hover:bg-[#9c7c28] dark:bg-[#DDBE6B] dark:hover:bg-[#c9ab57] text-white dark:text-[#0B0B0B] disabled:opacity-40 transition-colors cursor-pointer font-bold"
              title="Send question"
            >
              <Send className="w-4 h-4 text-white dark:text-[#0B0B0B]" />
            </button>
          </form>

        </div>
      )}

      {/* Floating Eye-Tracking Robot Avatar */}
      <div
        ref={robotRef}
        onClick={() => setIsOpen(!isOpen)}
        className="pointer-events-auto relative group cursor-pointer flex flex-col items-center select-none"
        title={isOpen ? "Close Assistant" : "Click to chat with Balraj's Robot Assistant!"}
      >
        {/* Floating Speech Bubble Prompt when closed */}
        {!isOpen && (
          <div className="absolute -top-12 right-0 bg-white dark:bg-[#161616] text-[#1A1917] dark:text-[#F2F0E8] text-xs font-semibold px-3 py-1.5 rounded-2xl shadow-lg border border-[#E2DDD5] dark:border-[#DDBE6B]/40 whitespace-nowrap animate-bounce flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#B89535] dark:text-[#DDBE6B]" />
            <span>Chat with me! 🤖</span>
          </div>
        )}

        {/* Render Vector Robot with Champagne Gold Accents */}
        <div className="relative w-16 h-16 sm:w-18 sm:h-18 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full drop-shadow-xl"
          >
            {/* Antenna Glow */}
            <circle cx="50" cy="14" r="5" fill="#B89535" className="animate-pulse dark:fill-[#DDBE6B]" />
            <line x1="50" y1="19" x2="50" y2="28" stroke="#6E6A60" strokeWidth="4" strokeLinecap="round" />

            {/* Robot Head Outer Box */}
            <rect
              x="20"
              y="28"
              width="60"
              height="44"
              rx="14"
              fill="#161616"
              stroke="#DDBE6B"
              strokeWidth="3"
            />

            {/* Face Screen Visor */}
            <rect
              x="26"
              y="34"
              width="48"
              height="30"
              rx="9"
              fill="#0B0B0B"
            />

            {/* Left Eye Socket */}
            <circle cx="40" cy="48" r="8" fill="#F2F0E8" />
            {/* Left Pupil (Tracks Cursor Position) */}
            <circle
              cx={40 + pupilOffset.x}
              cy={48 + pupilOffset.y}
              r="4"
              fill="#DDBE6B"
            />
            {/* Left Pupil Highlight */}
            <circle
              cx={40 + pupilOffset.x + 1.2}
              cy={48 + pupilOffset.y - 1.2}
              r="1.2"
              fill="#0B0B0B"
            />

            {/* Right Eye Socket */}
            <circle cx="60" cy="48" r="8" fill="#F2F0E8" />
            {/* Right Pupil (Tracks Cursor Position) */}
            <circle
              cx={60 + pupilOffset.x}
              cy={48 + pupilOffset.y}
              r="4"
              fill="#DDBE6B"
            />
            {/* Right Pupil Highlight */}
            <circle
              cx={60 + pupilOffset.x + 1.2}
              cy={48 + pupilOffset.y - 1.2}
              r="1.2"
              fill="#0B0B0B"
            />

            {/* Friendly Digital Mouth */}
            <path
              d="M 42 57 Q 50 62 58 57"
              stroke="#DDBE6B"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
            />

            {/* Ear Lights */}
            <rect x="14" y="42" width="6" height="16" rx="3" fill="#DDBE6B" />
            <rect x="80" y="42" width="6" height="16" rx="3" fill="#DDBE6B" />

            {/* Robot Neck & Body Base */}
            <rect x="42" y="72" width="16" height="8" fill="#252525" />
            <path
              d="M 28 80 C 28 76 72 76 72 80 L 76 96 C 76 98 24 98 24 96 Z"
              fill="#161616"
              stroke="#DDBE6B"
              strokeWidth="2"
            />
            {/* Body Chest Light */}
            <circle cx="50" cy="88" r="3.5" fill="#DDBE6B" className="animate-ping" />
            <circle cx="50" cy="88" r="3.5" fill="#DDBE6B" />
          </svg>
        </div>

      </div>

    </div>
  );
};

export default RobotAssistant;
