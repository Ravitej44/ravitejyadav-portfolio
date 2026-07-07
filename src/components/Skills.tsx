import { motion } from 'framer-motion';
import { Terminal, Globe, Database, Cpu } from 'lucide-react';

interface Skill {
  name: string;
  level: number;
}

interface SkillGroup {
  category: string;
  icon: React.ReactNode;
  skills: Skill[];
  color: string;
}

export const Skills: React.FC = () => {
  const skillGroups: SkillGroup[] = [
    {
      category: 'Programming',
      icon: <Terminal size={22} />,
      color: 'text-primary border-primary/20',
      skills: [
        { name: 'Java & OOP', level: 85 },
        { name: 'Python', level: 80 },
        { name: 'C++', level: 75 },
        { name: 'C Language', level: 80 },
        { name: 'JavaScript (ES6)', level: 80 }
      ]
    },
    {
      category: 'Web Development',
      icon: <Globe size={22} />,
      color: 'text-accent border-accent/20',
      skills: [
        { name: 'HTML5 & CSS3', level: 90 },
        { name: 'React.js / TS', level: 75 },
        { name: 'Bootstrap 5', level: 85 },
        { name: 'Tailwind CSS', level: 80 }
      ]
    },
    {
      category: 'Database System',
      icon: <Database size={22} />,
      color: 'text-secondary border-secondary/20',
      skills: [
        { name: 'MySQL', level: 80 },
        { name: 'SQL Queries', level: 80 },
        { name: 'Relational DB', level: 75 }
      ]
    },
    {
      category: 'Tools & IDEs',
      icon: <Cpu size={22} />,
      color: 'text-accent border-accent/20',
      skills: [
        { name: 'Git & GitHub', level: 85 },
        { name: 'VS Code', level: 90 },
        { name: 'Eclipse IDE', level: 75 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 relative bg-[#050816] border-t border-white/5">
      {/* Background shape */}
      <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] rounded-full bg-secondary opacity-5 filter blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-accent font-mono font-bold block mb-2">My Capabilities</span>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold text-white">
            Technical <span className="text-gradient-purple-cyan">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full" />
        </div>

        {/* Skill Groups Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillGroups.map((group, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glassmorphism rounded-2xl border-white/5 bg-white/[0.01] hover:bg-white/[0.02] flex flex-col justify-between overflow-hidden relative p-6 transition-all duration-300 hover:border-accent/15 group"
            >
              <div>
                {/* Icon & Title */}
                <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-6">
                  <div className={`p-2 rounded-xl bg-white/[0.02] border ${group.color} text-white`}>
                    {group.icon}
                  </div>
                  <h3 className="text-lg font-display font-bold text-white group-hover:text-accent transition-colors duration-300">
                    {group.category}
                  </h3>
                </div>

                {/* Skills Meters list */}
                <div className="space-y-5">
                  {group.skills.map((skill, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-textMain/80">{skill.name}</span>
                        <span className="font-mono text-accent">{skill.level}%</span>
                      </div>
                      
                      {/* Progress bar container */}
                      <div className="h-1.5 w-full bg-white/[0.03] rounded-full overflow-hidden relative">
                        {/* Dynamic animation on scroll */}
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, delay: i * 0.1, ease: 'easeOut' }}
                          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
