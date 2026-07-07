import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight, ArrowLeft } from 'lucide-react';

interface Project {
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  github: string;
  demo: string;
}

export const Projects: React.FC = () => {
  const [width, setWidth] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const projects: Project[] = [
    {
      title: 'Premium Portfolio',
      category: 'Web Development',
      description: 'Award-winning single-page portfolio utilizing React, TypeScript, Tailwind, Framer Motion, and Three.js 3D particles.',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Three.js'],
      image: '/images/project-portfolio.png',
      github: 'https://github.com/Ravitej44',
      demo: '#home'
    },
    {
      title: 'Student Management System',
      category: 'Java Enterprise',
      description: 'Desktop application designed to securely manage, search, and update student profiles with a connected MySQL database.',
      tags: ['Java', 'MySQL', 'JDBC', 'Swing', 'MVC'],
      image: '/images/project-student-sys.png',
      github: 'https://github.com/Ravitej44',
      demo: '#'
    },
    {
      title: 'Library Management System',
      category: 'Python Desktop',
      description: 'System to manage book catalogs, tracking lending timelines, returns calculations, and inventory databases.',
      tags: ['Python', 'SQLite', 'Tkinter', 'CustomTkinter'],
      image: '/images/project-library-sys.png',
      github: 'https://github.com/Ravitej44',
      demo: '#'
    },
    {
      title: 'Advanced Weather App',
      category: 'Web API Integration',
      description: 'Dynamic dashboard fetching real-time weather metrics using OpenWeatherMap API, equipped with glassmorphic cards.',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Fetch API'],
      image: '/images/project-weather.png',
      github: 'https://github.com/Ravitej44',
      demo: '#'
    },
    {
      title: 'Interactive JS Calculator',
      category: 'Web Tool',
      description: 'Neumorphic web calculator providing full support for basic and advanced arithmetic functions.',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'DOM API'],
      image: '/images/project-calculator.png',
      github: 'https://github.com/Ravitej44',
      demo: '#'
    },
    {
      title: 'Persistent To-Do App',
      category: 'Web Productivity',
      description: 'List manager offering persistent task lists via HTML5 local storage caching, designed with responsive CSS layouts.',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage'],
      image: '/images/project-todo.png',
      github: 'https://github.com/Ravitej44',
      demo: '#'
    }
  ];

  useEffect(() => {
    if (carouselRef.current) {
      setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
    }
  }, []);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#050816]">
      {/* Background shape */}
      <div className="absolute top-[40%] right-[-10%] w-[350px] h-[350px] rounded-full bg-primary opacity-5 filter blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 mb-12 flex justify-between items-end">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-accent font-mono font-bold block mb-2">Portfolio Showcase</span>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold text-white">
            Projects <span className="text-gradient-purple-cyan">&amp; Works</span>
          </h2>
        </div>
        <div className="hidden md:flex gap-4 items-center text-textMain/50 text-xs font-mono select-none">
          <ArrowLeft size={16} /> Drag to explore <ArrowRight size={16} />
        </div>
      </div>

      {/* Horizontal Drag Carousel */}
      <div className="w-full select-none cursor-grab active:cursor-grabbing overflow-hidden px-6 md:px-[calc((100vw-min(100%,1152px))/2)]">
        <motion.div 
          ref={carouselRef} 
          className="flex gap-6 w-max py-4"
          drag="x"
          dragConstraints={{ right: 0, left: -width }}
        >
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              className="w-[290px] md:w-[360px] h-[480px] glassmorphism rounded-2xl border-white/5 bg-white/[0.01] hover:bg-white/[0.02] flex flex-col justify-between overflow-hidden relative group p-5 transition-all duration-300 hover:border-accent/20"
            >
              <div>
                {/* Image Wrapper */}
                <div className="w-full h-48 overflow-hidden rounded-xl mb-5 relative">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/20 to-transparent opacity-60" />
                  <span className="absolute top-3 left-3 text-[10px] uppercase font-mono font-bold tracking-wider px-3 py-1 rounded-full bg-[#050816]/80 border border-white/10 text-accent">
                    {project.category}
                  </span>
                </div>

                {/* Info */}
                <h3 className="text-xl font-display font-bold text-white mb-2 group-hover:text-accent transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-sm text-textMain/70 leading-relaxed line-clamp-3">
                  {project.description}
                </p>
              </div>

              <div>
                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.slice(0, 3).map((tag, i) => (
                    <span key={i} className="text-[10px] font-mono border border-white/5 bg-white/[0.02] text-textMain/60 px-2 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t border-white/5">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-mono border border-white/10 text-white/80 hover:bg-white/5 transition-colors"
                  >
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="14" width="14" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg> Repository
                  </a>
                  {project.demo !== '#' && (
                    <a 
                      href={project.demo} 
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-mono bg-accent text-background font-bold hover:opacity-90 transition-all shadow-glow-accent"
                    >
                      Live Demo <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
