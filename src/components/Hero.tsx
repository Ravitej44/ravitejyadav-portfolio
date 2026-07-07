import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';
import gsap from 'gsap';

// Magnetic Button Wrapper
const MagneticButton: React.FC<{ children: React.ReactNode; className?: string; href?: string; download?: boolean }> = ({ 
  children, 
  className = '', 
  href = '#',
  download = false 
}) => {
  const ref = useRef<HTMLAnchorElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = el.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    // Magnetic pull delta
    const deltaX = clientX - centerX;
    const deltaY = clientY - centerY;
    
    x.set(deltaX * 0.35);
    y.set(deltaY * 0.35);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      download={download ? 'Ravitej_Yadav_Resume.pdf' : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={`relative inline-flex items-center justify-center ${className}`}
    >
      {children}
    </motion.a>
  );
};

export const Hero: React.FC = () => {
  const typedRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Simple text reveal logic using GSAP for the large typography
    const tl = gsap.timeline({ delay: 2.3 });
    
    tl.fromTo('.hero-reveal', 
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
    );

    // Typing effect logic
    const words = [
      'Computer Engineering Student',
      'Frontend Web Developer',
      'Java & OOP Programmer',
      'Python Enthusiast'
    ];
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;

    const type = () => {
      const el = typedRef.current;
      if (!el) return;

      const currentWord = words[wordIndex];
      if (isDeleting) {
        el.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 40;
      } else {
        el.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 80;
      }

      if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        typingSpeed = 2000; // Pause at full word
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typingSpeed = 500; // Pause before typing next word
      }

      setTimeout(type, typingSpeed);
    };

    const typeTimeout = setTimeout(type, 3000);

    return () => clearTimeout(typeTimeout);
  }, []);

  return (
    <section id="home" className="min-vh-100 relative flex items-center justify-center overflow-hidden bg-[#050816] pt-24 pb-12">
      {/* Background radial gradient blobs */}
      <div className="absolute top-[10%] left-[5%] w-[350px] h-[350px] rounded-full bg-primary opacity-10 filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-[400px] h-[400px] rounded-full bg-accent opacity-5 filter blur-[150px] pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side: Large Asymmetric Typography & Content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 2.2 }}
            className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-accent mb-4 px-3 py-1 rounded-full border border-accent/20 bg-accent/5"
          >
            Ravitej Yadav Portfolio
          </motion.span>

          <h1 className="text-5xl md:text-7xl font-display font-black text-white leading-[1.05] tracking-tighter mb-6">
            <div className="overflow-hidden h-[60px] md:h-[80px]">
              <span className="hero-reveal inline-block">ENGINEERING</span>
            </div>
            <div className="overflow-hidden h-[60px] md:h-[80px] text-gradient-purple-cyan font-display">
              <span className="hero-reveal inline-block">THE FUTURE</span>
            </div>
          </h1>

          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 3.2 }}
            className="text-xl md:text-2xl font-mono text-textMain/80 min-h-[35px] mb-6 flex items-center gap-2"
          >
            <span>&gt;</span> <span ref={typedRef} className="font-mono text-accent"></span><span className="animate-ping font-mono">|</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.3 }}
            className="text-base md:text-lg text-textMain/70 max-w-xl leading-relaxed mb-8 ml-1"
          >
            Computer Engineering student at PC Polytechnic. Specializing in high-performance software architecture, frontend frameworks, and core algorithms.
          </motion.p>

          {/* Interactive CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.5 }}
            className="flex flex-wrap gap-4 items-center mb-10"
          >
            <MagneticButton 
              href="Ravitej_Yadav_Resume.pdf" 
              download={true}
              className="px-8 py-3.5 rounded-full bg-accent text-background font-bold text-xs uppercase tracking-wider shadow-glow-accent hover:opacity-90 transition-all font-mono"
            >
              Get Resume <ArrowRight size={14} className="ml-2" />
            </MagneticButton>

            <MagneticButton 
              href="#contact" 
              className="px-8 py-3.5 rounded-full border border-white/10 text-white hover:bg-white/5 font-bold text-xs uppercase tracking-wider transition-all font-mono"
            >
              Contact Me
            </MagneticButton>
          </motion.div>

          {/* Social connections */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 3.8 }}
            className="flex items-center gap-5 border-t border-white/5 pt-6 w-full max-w-md"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-textMain/40">Connect</span>
            <div className="flex gap-4">
              <a href="https://github.com/Ravitej44" target="_blank" rel="noopener noreferrer" className="text-textMain/60 hover:text-accent transition-colors">
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="18" width="18" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/ravitej-yadav-3a449041b/" target="_blank" rel="noopener noreferrer" className="text-textMain/60 hover:text-accent transition-colors">
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="18" width="18" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"></path>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
              <a href="mailto:ravitejyadav26@gmail.com" className="text-textMain/60 hover:text-accent transition-colors">
                <Mail size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Abstract Floating Graphic Photo Frame */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, delay: 2.6, ease: 'easeOut' }}
            className="relative w-[300px] h-[380px] md:w-[320px] md:h-[400px]"
          >
            {/* Multi-layered abstract borders */}
            <div className="absolute inset-0 border border-primary/20 rounded-2xl rotate-3 translate-x-4 translate-y-4 pointer-events-none" />
            <div className="absolute inset-0 border border-accent/20 rounded-2xl -rotate-3 -translate-x-3 -translate-y-3 pointer-events-none" />
            
            {/* Glow backing */}
            <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-br from-primary to-accent opacity-20 filter blur-md animate-pulse pointer-events-none" />
            
            {/* Main glass frame */}
            <div className="absolute inset-0 glassmorphism rounded-2xl border-white/10 overflow-hidden flex items-center justify-center p-3">
              <img 
                src="/images/profile.jpg" 
                alt="Ravitej Yadav Profile" 
                className="w-full h-full object-cover rounded-xl"
              />
            </div>

            {/* Glowing Tag */}
            <div className="absolute bottom-4 -right-6 glassmorphism border-white/10 py-2 px-4 rounded-xl shadow-glass flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-accent animate-ping" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-white font-bold">Pune, IN</span>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
