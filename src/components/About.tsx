import { motion } from 'framer-motion';
import { Calendar, Award, GraduationCap, Trophy, Flag, User } from 'lucide-react';

interface TimelineItem {
  year: string;
  type: 'education' | 'achievement' | 'experience';
  title: string;
  subtitle: string;
  description: string;
  badge?: string;
  icon: React.ReactNode;
}

export const About: React.FC = () => {
  const timelineData: TimelineItem[] = [
    {
      year: '2024 - Present',
      type: 'education',
      title: 'Diploma in Computer Engineering',
      subtitle: 'Pimpri Chinchwad Polytechnic, Pune',
      description: 'Currently in final year. Structuring knowledge in core database systems, computing logic, assembly, OOP paradigms, and operating system modules.',
      badge: 'Pursuing',
      icon: <GraduationCap size={18} />
    },
    {
      year: '2026',
      type: 'achievement',
      title: 'D1 Zonal Basketball Winner',
      subtitle: 'Division 1 Championship',
      description: 'Competed at regional levels, leading defense metrics and securing the gold trophy for PC Polytechnic.',
      badge: 'Winner',
      icon: <Trophy size={18} />
    },
    {
      year: '2025',
      type: 'experience',
      title: 'Umpire - Badminton Tournaments',
      subtitle: 'Sports Officiating Leadership',
      description: 'Officiated tournament schedules, resolved on-court disputes, maintained player standards, and ensured rule enforcement for competitive brackets.',
      badge: 'Official',
      icon: <Flag size={18} />
    },
    {
      year: '2024',
      type: 'achievement',
      title: 'YGCI Football National Champion',
      subtitle: 'National Level Tournament',
      description: 'Represented state-zonal team, winning the championship round in key football fixtures.',
      badge: 'National Gold',
      icon: <Trophy size={18} />
    },
    {
      year: 'Class of 2024',
      type: 'education',
      title: 'Secondary School Certificate (SSC)',
      subtitle: 'Mar Ivanios Convent High School',
      description: 'Graduated with Distinction, developing deep analytical aptitude and computational logic structures.',
      badge: '89.20%',
      icon: <GraduationCap size={18} />
    }
  ];

  return (
    <section id="about" className="py-24 relative bg-[#050816] border-t border-white/5">
      {/* Glow shapes */}
      <div className="absolute top-[30%] left-[-10%] w-[300px] h-[300px] rounded-full bg-accent opacity-5 filter blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-accent font-mono font-bold block mb-2">Who I Am</span>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold text-white">
            About Me &amp; <span className="text-gradient-purple-cyan">Journey</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent mt-4 rounded-full" />
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Bio & Core Info */}
          <div className="lg:col-span-5 space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glassmorphism p-6 rounded-2xl border-white/5"
            >
              <div className="flex items-center gap-3 mb-4 text-accent">
                <User size={20} />
                <h3 className="text-lg font-display font-bold text-white">Professional Summary</h3>
              </div>
              <p className="text-sm text-textMain/80 leading-relaxed">
                I am a passionate Computer Engineering student at Pimpri Chinchwad Polytechnic with a strong interest in software development, web technologies, and algorithmic problem-solving. I enjoy learning new technologies and building projects that improve my practical skills.
              </p>
            </motion.div>

            {/* Quick Details Card */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glassmorphism p-6 rounded-2xl border-white/5 space-y-4"
            >
              <div className="flex items-center gap-3 text-primary">
                <Calendar size={20} />
                <h3 className="text-lg font-display font-bold text-white">Identity Details</h3>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-textMain/40 block font-mono">DATE OF BIRTH</span>
                  <span className="text-white font-medium mt-0.5 block">26 Feb 2008</span>
                </div>
                <div>
                  <span className="text-textMain/40 block font-mono">LANGUAGES</span>
                  <span className="text-white font-medium mt-0.5 block">English, Hindi, Marathi</span>
                </div>
                <div className="col-span-2">
                  <span className="text-textMain/40 block font-mono">INSTITUTION</span>
                  <span className="text-white font-medium mt-0.5 block">Pimpri Chinchwad Polytechnic</span>
                </div>
              </div>
            </motion.div>

            {/* Interactive Hobbies Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glassmorphism p-6 rounded-2xl border-white/5"
            >
              <h3 className="text-lg font-display font-bold text-white mb-4">Interests & Hobbies</h3>
              <div className="flex flex-wrap gap-2.5">
                <span className="py-2 px-4 rounded-full text-xs font-semibold font-mono border border-white/5 bg-white/[0.02] text-textMain/80 flex items-center gap-2 hover:border-primary/30 transition-all hover:scale-105">
                  ⚽ Football
                </span>
                <span className="py-2 px-4 rounded-full text-xs font-semibold font-mono border border-white/5 bg-white/[0.02] text-textMain/80 flex items-center gap-2 hover:border-accent/30 transition-all hover:scale-105">
                  🏀 Basketball
                </span>
                <span className="py-2 px-4 rounded-full text-xs font-semibold font-mono border border-white/5 bg-white/[0.02] text-textMain/80 flex items-center gap-2 hover:border-secondary/30 transition-all hover:scale-105">
                  💻 Coding
                </span>
                <span className="py-2 px-4 rounded-full text-xs font-semibold font-mono border border-white/5 bg-white/[0.02] text-textMain/80 flex items-center gap-2 hover:border-accent/30 transition-all hover:scale-105">
                  🏸 Badminton
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: High-tech Milestones Board */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-display font-bold text-white mb-6 pl-1 flex items-center gap-2.5">
              <Award size={20} className="text-accent" /> Journey Milestones
            </h3>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {timelineData.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`glassmorphism p-5 rounded-2xl border-white/5 bg-white/[0.01] hover:bg-white/[0.02] transition-all duration-300 hover:border-accent/15 flex flex-col justify-between ${
                    index === 0 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs font-mono font-bold text-accent">{item.year}</span>
                      {item.badge && (
                        <span className="text-[9px] font-mono bg-white/[0.03] text-textMain/60 px-2 py-0.5 rounded border border-white/10">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    
                    <h4 className="text-sm md:text-base font-display font-bold text-white flex items-center gap-2 mt-1">
                      <span className="text-textMain/40">{item.icon}</span>
                      {item.title}
                    </h4>
                    <span className="text-xs font-mono text-textMain/50 block mt-0.5">{item.subtitle}</span>
                  </div>
                  <p className="text-xs text-textMain/75 leading-relaxed mt-4 pt-3 border-t border-white/5">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
