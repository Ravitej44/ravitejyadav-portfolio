import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [validated, setValidated] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setValidated(true);

    const form = e.currentTarget;
    if (!form.checkValidity()) {
      return;
    }

    setSubmitting(true);

    // Simulate sending message
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setValidated(false);

      // Hide success banner after 5 seconds
      setTimeout(() => {
        setSuccess(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative bg-[#050816] border-t border-white/5">
      {/* Background shape */}
      <div className="absolute bottom-[10%] left-[-10%] w-[300px] h-[300px] rounded-full bg-accent opacity-5 filter blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="mb-16 text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-accent font-mono font-bold block mb-2">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold text-white">
            Contact <span className="text-gradient-purple-cyan">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Details cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            <div className="space-y-6">
              {/* Card 1: Email */}
              <div className="glassmorphism p-6 rounded-2xl border-white/5 bg-white/[0.01] hover:border-accent/15 transition-all flex items-center gap-5 group">
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-accent group-hover:bg-accent/10 transition-colors">
                  <Mail size={22} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-textMain/40 block">Email Me</span>
                  <a href="mailto:ravitejyadav26@gmail.com" className="text-sm font-semibold text-white hover:text-accent transition-colors mt-0.5 block">
                    ravitejyadav26@gmail.com
                  </a>
                </div>
              </div>

              {/* Card 2: Phone */}
              <div className="glassmorphism p-6 rounded-2xl border-white/5 bg-white/[0.01] hover:border-accent/15 transition-all flex items-center gap-5 group">
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-primary group-hover:bg-primary/10 transition-colors">
                  <Phone size={22} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-textMain/40 block">Call Me</span>
                  <a href="tel:+919373610941" className="text-sm font-semibold text-white hover:text-primary transition-colors mt-0.5 block">
                    +91 9373610941
                  </a>
                </div>
              </div>

              {/* Card 3: Location */}
              <div className="glassmorphism p-6 rounded-2xl border-white/5 bg-white/[0.01] hover:border-accent/15 transition-all flex items-center gap-5 group">
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-secondary group-hover:bg-secondary/10 transition-colors">
                  <MapPin size={22} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-textMain/40 block">My Location</span>
                  <span className="text-sm font-semibold text-white mt-0.5 block">
                    Pimple Gurav, New Sangvi, Pune-411061, IN
                  </span>
                </div>
              </div>
            </div>

            {/* Social badges wrapper */}
            <div className="glassmorphism p-6 rounded-2xl border-white/5 bg-white/[0.01] flex justify-around items-center">
              <a 
                href="https://github.com/Ravitej44" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-11 h-11 rounded-full border border-white/10 hover:border-white/30 text-white/60 hover:text-white flex items-center justify-center hover:bg-white/5 transition-all hover:-translate-y-1 shadow-sm"
                aria-label="GitHub Profile"
              >
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="20" width="20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                </svg>
              </a>
              <a 
                href="https://www.linkedin.com/in/ravitej-yadav-3a449041b/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-11 h-11 rounded-full border border-white/10 hover:border-accent/30 text-white/60 hover:text-accent flex items-center justify-center hover:bg-accent/10 transition-all hover:-translate-y-1 shadow-sm"
                aria-label="LinkedIn Profile"
              >
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="20" width="20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"></path>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-11 h-11 rounded-full border border-white/10 hover:border-primary/30 text-white/60 hover:text-primary flex items-center justify-center hover:bg-primary/10 transition-all hover:-translate-y-1 shadow-sm"
                aria-label="Instagram Profile"
              >
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="20" width="20" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01"></path>
                </svg>
              </a>
            </div>

          </div>

          {/* Right Column: Glass Contact Form */}
          <div className="lg:col-span-7">
            <div className="glassmorphism p-8 rounded-3xl border-white/5 bg-white/[0.01] h-full flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-display font-bold text-white mb-6 pl-1">Send a Message</h3>
                
                <form onSubmit={handleSubmit} noValidate className={`space-y-6 ${validated ? 'was-validated' : ''}`}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="relative">
                      <input 
                        type="text" 
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-white/[0.02] border border-white/10 focus:border-accent focus:ring-1 focus:ring-accent rounded-xl px-4 py-3 text-sm text-white placeholder-transparent outline-none transition-all peer"
                        placeholder="Your Name"
                      />
                      <label 
                        htmlFor="name"
                        className="absolute left-4 top-3 text-xs text-textMain/40 font-semibold transition-all pointer-events-none peer-placeholder-shown:text-sm peer-placeholder-shown:top-3.5 peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-accent peer-not-placeholder-shown:top-1.5 peer-not-placeholder-shown:text-[10px]"
                      >
                        Your Name
                      </label>
                    </div>

                    <div className="relative">
                      <input 
                        type="email" 
                        id="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-white/[0.02] border border-white/10 focus:border-accent focus:ring-1 focus:ring-accent rounded-xl px-4 py-3 text-sm text-white placeholder-transparent outline-none transition-all peer"
                        placeholder="Your Email"
                      />
                      <label 
                        htmlFor="email"
                        className="absolute left-4 top-3 text-xs text-textMain/40 font-semibold transition-all pointer-events-none peer-placeholder-shown:text-sm peer-placeholder-shown:top-3.5 peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-accent peer-not-placeholder-shown:top-1.5 peer-not-placeholder-shown:text-[10px]"
                      >
                        Your Email
                      </label>
                    </div>
                  </div>

                  <div className="relative">
                    <input 
                      type="text" 
                      id="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-white/[0.02] border border-white/10 focus:border-accent focus:ring-1 focus:ring-accent rounded-xl px-4 py-3 text-sm text-white placeholder-transparent outline-none transition-all peer"
                      placeholder="Subject"
                    />
                    <label 
                      htmlFor="subject"
                      className="absolute left-4 top-3 text-xs text-textMain/40 font-semibold transition-all pointer-events-none peer-placeholder-shown:text-sm peer-placeholder-shown:top-3.5 peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-accent peer-not-placeholder-shown:top-1.5 peer-not-placeholder-shown:text-[10px]"
                    >
                      Subject
                    </label>
                  </div>

                  <div className="relative">
                    <textarea 
                      id="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      style={{ height: '140px' }}
                      className="w-full bg-white/[0.02] border border-white/10 focus:border-accent focus:ring-1 focus:ring-accent rounded-xl px-4 py-3 text-sm text-white placeholder-transparent outline-none transition-all peer resize-none"
                      placeholder="Message"
                    />
                    <label 
                      htmlFor="message"
                      className="absolute left-4 top-3 text-xs text-textMain/40 font-semibold transition-all pointer-events-none peer-placeholder-shown:text-sm peer-placeholder-shown:top-3.5 peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-accent peer-not-placeholder-shown:top-1.5 peer-not-placeholder-shown:text-[10px]"
                    >
                      Message
                    </label>
                  </div>

                  <button 
                    type="submit" 
                    disabled={submitting}
                    className="w-full py-3.5 rounded-xl bg-accent text-background font-bold text-xs uppercase tracking-wider transition-all duration-300 hover:opacity-90 flex items-center justify-center gap-2 disabled:opacity-50 shadow-glow-accent"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={14} className="animate-spin" /> Sending...
                      </>
                    ) : (
                      <>
                        <Send size={14} /> Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Alert Feedback Messages */}
              <AnimatePresence>
                {success && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="mt-4 p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5 text-emerald-400 text-xs flex items-center gap-2"
                  >
                    <CheckCircle2 size={16} /> Message sent successfully! I will get back to you shortly.
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
