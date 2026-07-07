import { motion } from 'framer-motion';
import { Award, Briefcase, Calendar, CheckCircle2 } from 'lucide-react';

interface Cert {
  title: string;
  issuer: string;
  date: string;
  details: string;
  badgeUrl: string;
}

interface Exp {
  role: string;
  company: string;
  date: string;
  details: string[];
}

export const Experience: React.FC = () => {
  const experiences: Exp[] = [
    {
      role: 'Badminton Umpire & Referee',
      company: 'Zonal & District Sports Clubs',
      date: '2025 - Present',
      details: [
        'Officiated district and zonal level competitive badminton matches.',
        'Ensured rules compliance, coordinated matches schedules, and resolved court disputes.',
        'Developed strong leadership, conflict resolution, and split-second decision-making skills.'
      ]
    },
    {
      role: 'Sports Team Co-captain',
      company: 'Pimpri Chinchwad Polytechnic Athletics',
      date: '2024 - 2026',
      details: [
        'Organized tactical schemes and team formations for tournament matches.',
        'Coordinated with sports department heads to organize inter-class tournaments.',
        'Secured gold and winner honors for regional brackets in football and basketball.'
      ]
    }
  ];

  const certifications: Cert[] = [
    {
      title: 'Java Programmer Certification',
      issuer: 'Oracle Academy / Partner program',
      date: 'Verified 2025',
      details: 'Comprehensive OOP principles, exception handling, multithreading, databases JDBC, and logic structures.',
      badgeUrl: '/images/cert-java.png'
    },
    {
      title: 'Python Developer Certificate',
      issuer: 'Cognitive Class AI / Partner',
      date: 'Verified 2025',
      details: 'File structures handling, databases SQL operations, data modeling, algorithms, and modular frameworks.',
      badgeUrl: '/images/cert-python.png'
    },
    {
      title: 'Full Stack Web Development',
      issuer: 'Zonal Tech Academies',
      date: 'Verified 2025',
      details: 'Responsive layout designs utilizing Bootstrap framework, responsive JavaScript, and DOM structures.',
      badgeUrl: '/images/cert-webdev.png'
    },
    {
      title: 'C Language Programming Seal',
      issuer: 'IIT Bombay / Spoken Tutorial',
      date: 'Verified 2024',
      details: 'Structured logic layout, memory allocations, pointer arrays, files access systems, and structs.',
      badgeUrl: '/images/cert-c.png'
    },
    {
      title: 'C++ Specialist Certification',
      issuer: 'IIT Bombay / Spoken Tutorial',
      date: 'Verified 2024',
      details: 'Object oriented features, constructors/destructors, multiple inheritance, templates, and STL streams.',
      badgeUrl: '/images/cert-cpp.png'
    }
  ];

  return (
    <section id="experience" className="py-24 relative bg-[#050816] border-t border-white/5">
      {/* Background shape */}
      <div className="absolute top-[20%] left-[-15%] w-[350px] h-[350px] rounded-full bg-primary opacity-5 filter blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="mb-16 text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-accent font-mono font-bold block mb-2">Qualifications</span>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold text-white">
            Experience &amp; <span className="text-gradient-purple-cyan">Certifications</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Sports/Leadership Experience */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-display font-bold text-white mb-6 flex items-center gap-2.5">
              <Briefcase size={20} className="text-primary" /> Extracurricular Experience
            </h3>

            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glassmorphism p-6 rounded-2xl border-white/5 bg-white/[0.01]"
                >
                  <div className="flex justify-between items-start flex-wrap gap-2 mb-4">
                    <div>
                      <h4 className="text-lg font-display font-bold text-white">{exp.role}</h4>
                      <span className="text-xs font-mono text-accent">{exp.company}</span>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-textMain/55 px-2 py-0.5 rounded border border-white/10 flex items-center gap-1">
                      <Calendar size={10} /> {exp.date}
                    </span>
                  </div>

                  <ul className="space-y-2">
                    {exp.details.map((detail, i) => (
                      <li key={i} className="text-xs text-textMain/80 flex items-start gap-2 leading-relaxed">
                        <CheckCircle2 size={12} className="text-accent mt-0.5 flex-shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Certifications Deck */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-display font-bold text-white mb-6 flex items-center gap-2.5">
              <Award size={20} className="text-accent" /> Professional Certifications
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glassmorphism rounded-2xl border-white/5 bg-white/[0.01] hover:bg-white/[0.02] flex flex-col justify-between p-5 transition-all duration-300 hover:border-accent/15 group relative overflow-hidden"
                >
                  {/* Badge Glow Ring */}
                  <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-accent/5 group-hover:bg-accent/10 transition-colors duration-300 filter blur-xl" />

                  <div>
                    {/* Badge Image */}
                    <div className="w-12 h-12 mb-4 bg-white/[0.02] rounded-xl border border-white/5 p-1 flex items-center justify-center">
                      <img 
                        src={cert.badgeUrl} 
                        alt={`${cert.title} Badge`} 
                        className="w-full h-full object-contain filter brightness-95 group-hover:scale-110 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>

                    <h4 className="text-sm font-display font-bold text-white leading-snug group-hover:text-accent transition-colors duration-300 mb-1">
                      {cert.title}
                    </h4>
                    <span className="text-[10px] font-mono text-textMain/50 block mb-3">{cert.issuer}</span>
                    <p className="text-[11px] text-textMain/75 leading-relaxed">
                      {cert.details}
                    </p>
                  </div>

                  <div className="border-t border-white/5 pt-3 mt-4 flex justify-between items-center text-[10px] font-mono text-textMain/40">
                    <span>{cert.date}</span>
                    <span className="text-accent font-semibold tracking-wider uppercase">Verified Seal</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
