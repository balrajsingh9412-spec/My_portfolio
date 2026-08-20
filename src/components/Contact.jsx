import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, MessageSquare } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [status, setStatus] = useState({
    submitting: false,
    submitted: false,
    message: null,
    error: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setStatus({
        submitting: false,
        submitted: false,
        message: null,
        error: 'Please fill in all fields before sending.'
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      setStatus({
        submitting: false,
        submitted: false,
        message: null,
        error: 'Please enter a valid email address.'
      });
      return;
    }

    setStatus({
      submitting: true,
      submitted: false,
      message: null,
      error: null
    });

    try {
      const web3FormData = new FormData();

      web3FormData.append(
        'access_key',
        'cb14384d-36d6-4760-ae33-75a0b4179502'
      );

      web3FormData.append('name', formData.name);
      web3FormData.append('email', formData.email);
      web3FormData.append('message', formData.message);

      web3FormData.append(
        'subject',
        `New Contact Form Message from ${formData.name}`
      );

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: web3FormData
      });

      const data = await response.json();

      if (data.success) {
        setStatus({
          submitting: false,
          submitted: true,
          message:
            'Thank you! Your message has been sent successfully. I will get back to you soon.',
          error: null
        });

        setFormData({
          name: '',
          email: '',
          message: ''
        });

        setTimeout(() => {
          setStatus({
            submitting: false,
            submitted: false,
            message: null,
            error: null
          });
        }, 10000);
      } else {
        throw new Error(
          data.message || 'Failed to send message. Please try again.'
        );
      }
    } catch (err) {
      console.error('Web3Forms Submission Error:', err);

      setStatus({
        submitting: false,
        submitted: false,
        message: null,
        error:
          err.message ||
          'Failed to send message. Please try again later.'
      });
    }
  };

  return (
    <section
      id="contact"
      className="py-20 bg-[#F2EFE9] dark:bg-[#111111] transition-colors duration-300 relative"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#DDBE6B]/30 text-[#B89535] dark:text-[#DDBE6B] text-xs font-semibold uppercase tracking-wider mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            Get In Touch
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1917] dark:text-[#F2F0E8] tracking-tight">
            Let's Work Together
          </h2>

          <p className="text-[#6E6A60] dark:text-[#9A978F] text-sm max-w-xl mt-2">
            I'm currently looking for opportunities to grow as a Front-End Developer and work on exciting web projects.
          </p>

          <div className="w-12 h-1 bg-[#B89535] dark:bg-[#DDBE6B] rounded-full mt-3" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column */}
          <div className="lg:col-span-5 space-y-4">

            {/* Email Card */}
            <a
              href="mailto:balrajsingh9412@gmail.com"
              className="group p-5 bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#252525] hover:border-[#B89535]/50 dark:hover:border-[#DDBE6B]/50 rounded-2xl shadow-xs transition-all flex items-center gap-4 block"
            >
              <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] dark:bg-[#111111] text-[#B89535] dark:text-[#DDBE6B] border border-[#E2DDD5] dark:border-[#252525] flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                <Mail className="w-6 h-6" />
              </div>

              <div className="overflow-hidden">
                <span className="text-xs text-[#6E6A60] dark:text-[#9A978F] uppercase tracking-wide font-semibold block">
                  Email Me Direct
                </span>

                <span className="font-bold text-[#1A1917] dark:text-[#F2F0E8] text-sm truncate block group-hover:text-[#B89535] dark:group-hover:text-[#DDBE6B] transition-colors">
                  balrajsingh9412@gmail.com
                </span>
              </div>
            </a>

            {/* GitHub Card */}
            <a
              href="https://github.com/balrajsingh9412-spec"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#252525] hover:border-[#B89535]/50 dark:hover:border-[#DDBE6B]/50 rounded-2xl shadow-xs transition-all flex items-center gap-4 block"
            >
              <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] dark:bg-[#111111] text-[#B89535] dark:text-[#DDBE6B] border border-[#E2DDD5] dark:border-[#252525] flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                <GithubIcon className="w-6 h-6" />
              </div>

              <div>
                <span className="text-xs text-[#6E6A60] dark:text-[#9A978F] uppercase tracking-wide font-semibold block">
                  GitHub Profile
                </span>

                <span className="font-bold text-[#1A1917] dark:text-[#F2F0E8] text-sm group-hover:text-[#B89535] dark:group-hover:text-[#DDBE6B] transition-colors">
                  github.com/balrajsingh9412-spec
                </span>
              </div>
            </a>

            {/* LinkedIn Card */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#252525] hover:border-[#B89535]/50 dark:hover:border-[#DDBE6B]/50 rounded-2xl shadow-xs transition-all flex items-center gap-4 block"
            >
              <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] dark:bg-[#111111] text-[#B89535] dark:text-[#DDBE6B] border border-[#E2DDD5] dark:border-[#252525] flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                <LinkedinIcon className="w-6 h-6" />
              </div>

              <div>
                <span className="text-xs text-[#6E6A60] dark:text-[#9A978F] uppercase tracking-wide font-semibold block">
                  LinkedIn Network
                </span>

                <span className="font-bold text-[#1A1917] dark:text-[#F2F0E8] text-sm group-hover:text-[#B89535] dark:group-hover:text-[#DDBE6B] transition-colors">
                  linkedin.com/in/balraj-singh-boparai
                </span>
              </div>
            </a>

            {/* Location Card */}
            <a
              href="https://www.google.com/maps/search/?api=1&query=Malerkotla,+Punjab,+India"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#252525] hover:border-[#B89535]/50 dark:hover:border-[#DDBE6B]/50 rounded-2xl shadow-xs transition-all flex items-center gap-4 block"
              title="View Malerkotla, Punjab, India on Google Maps"
            >
              <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] dark:bg-[#111111] text-[#B89535] dark:text-[#DDBE6B] border border-[#E2DDD5] dark:border-[#252525] flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                <MapPin className="w-6 h-6" />
              </div>

              <div>
                <span className="text-xs text-[#6E6A60] dark:text-[#9A978F] uppercase tracking-wide font-semibold block">
                  Location (Click for Map)
                </span>

                <span className="font-bold text-[#1A1917] dark:text-[#F2F0E8] text-sm group-hover:text-[#B89535] dark:group-hover:text-[#DDBE6B] transition-colors">
                  Malerkotla, Punjab, India (Open to Relocate / Remote)
                </span>
              </div>
            </a>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#252525] rounded-2xl p-6 sm:p-8 shadow-xs">

            <h3 className="text-xl font-bold text-[#1A1917] dark:text-[#F2F0E8] mb-2">
              Send Me a Message
            </h3>

            <p className="text-xs text-[#6E6A60] dark:text-[#9A978F] mb-6">
              Have a question or opportunity? Drop me a message and I'll get back to you promptly.
            </p>

            {/* Error */}
            {status.error && (
              <div className="mb-6 p-4 rounded-xl bg-[#FAF8F5] dark:bg-[#111111] border border-[#E2DDD5] dark:border-[#252525] text-[#B89535] dark:text-[#DDBE6B] text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{status.error}</span>
              </div>
            )}

            {/* Success */}
            {status.submitted && (
              <div className="mb-6 p-4 rounded-xl bg-[#FAF8F5] dark:bg-[#111111] border border-[#B89535]/40 dark:border-[#DDBE6B]/40 text-[#B89535] dark:text-[#DDBE6B] text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />

                <span>
                  {status.message ||
                    'Thank you! Your message has been sent successfully.'}
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Name */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#6E6A60] dark:text-[#9A978F] mb-1.5">
                  Your Name{' '}
                  <span className="text-[#B89535] dark:text-[#DDBE6B]">
                    *
                  </span>
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] dark:bg-[#111111] border border-[#E2DDD5] dark:border-[#252525] text-[#1A1917] dark:text-[#F2F0E8] text-sm focus:outline-none focus:border-[#B89535] dark:focus:border-[#DDBE6B] transition-colors"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#6E6A60] dark:text-[#9A978F] mb-1.5">
                  Your Email Address{' '}
                  <span className="text-[#B89535] dark:text-[#DDBE6B]">
                    *
                  </span>
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. rahul@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] dark:bg-[#111111] border border-[#E2DDD5] dark:border-[#252525] text-[#1A1917] dark:text-[#F2F0E8] text-sm focus:outline-none focus:border-[#B89535] dark:focus:border-[#DDBE6B] transition-colors"
                  required
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#6E6A60] dark:text-[#9A978F] mb-1.5">
                  Your Message{' '}
                  <span className="text-[#B89535] dark:text-[#DDBE6B]">
                    *
                  </span>
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Hi Balraj, I'd like to discuss a front-end opportunity..."
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] dark:bg-[#111111] border border-[#E2DDD5] dark:border-[#252525] text-[#1A1917] dark:text-[#F2F0E8] text-sm focus:outline-none focus:border-[#B89535] dark:focus:border-[#DDBE6B] transition-colors resize-none"
                  required
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status.submitting}
                className="w-full py-3.5 px-6 rounded-xl bg-[#B89535] hover:bg-[#9c7c28] dark:bg-[#DDBE6B] dark:hover:bg-[#c9ab57] text-white dark:text-[#0B0B0B] font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                {status.submitting ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-white dark:text-[#0B0B0B]" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;