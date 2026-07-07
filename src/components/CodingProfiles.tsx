import { Code2, Terminal, Award, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface Profile {
  platform: string;
  icon: React.ReactNode;
  statName: string;
  statValue: string;
  badge: string;
  color: string;
  url: string;
  metrics: { label: string; val: string }[];
}

export const CodingProfiles: React.FC = () => {
  const profiles: Profile[] = [
    {
      platform: 'GitHub',
      icon: (
        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="24" width="24" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
        </svg>
      ),
      statName: 'Repositories',
      statValue: '25+',
      badge: 'Active Contributor',
      color: 'from-[#24292e] to-[#4078c0]',
      url: 'https://github.com/Ravitej44',
      metrics: [
        { label: 'Commits (2026)', val: '320+' },
        { label: 'Followers', val: '12' },
        { label: 'Starred Repos', val: '8' }
      ]
    },
    {
      platform: 'LeetCode',
      icon: <Code2 size={24} />,
      statName: 'Problems Solved',
      statValue: '180+',
      badge: 'Top 25%',
      color: 'from-[#ffa116] to-[#b35e00]',
      url: 'https://leetcode.com',
      metrics: [
        { label: 'Easy Solved', val: '82' },
        { label: 'Medium Solved', val: '78' },
        { label: 'Hard Solved', val: '20' }
      ]
    },
    {
      platform: 'HackerRank',
      icon: <Terminal size={24} />,
      statName: 'Badges earned',
      statValue: '5 Stars',
      badge: 'Gold in Java & Python',
      color: 'from-[#2ec866] to-[#0f8b3c]',
      url: 'https://hackerrank.com',
      metrics: [
        { label: 'Java Skills', val: 'Gold Badge' },
        { label: 'Python Skills', val: 'Gold Badge' },
        { label: 'Problem Solving', val: '5 Stars' }
      ]
    },
    {
      platform: 'CodeChef',
      icon: <Award size={24} />,
      statName: 'Rating score',
      statValue: '1420+',
      badge: '2-Star Coder',
      color: 'from-[#573d2a] to-[#a05a2c]',
      url: 'https://codechef.com',
      metrics: [
        { label: 'Div 3 Contest', val: 'Active' },
        { label: 'Global Rank', val: '18K' },
        { label: 'Stars Count', val: '2 Stars' }
      ]
    }
  ];

  return (
    <section className="py-24 relative bg-[#050816] overflow-hidden">
      {/* Background shape */}
      <div className="absolute top-[20%] left-[-15%] w-[400px] h-[400px] rounded-full bg-secondary opacity-5 filter blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-accent font-mono font-bold block mb-2">Algorithmic Profiles</span>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold text-white">
            Coding <span className="text-gradient-purple-cyan">Profiles</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {profiles.map((profile, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glassmorphism rounded-2xl border-white/5 bg-white/[0.01] hover:bg-white/[0.02] flex flex-col justify-between overflow-hidden relative group p-5 transition-all duration-300 hover:border-accent/15"
            >
              {/* Top Row */}
              <div className="flex justify-between items-start mb-6">
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${profile.color} text-white shadow-lg`}>
                  {profile.icon}
                </div>
                <span className="text-[10px] font-mono font-bold text-accent px-2 py-0.5 rounded-full border border-accent/25 bg-accent/5">
                  {profile.badge}
                </span>
              </div>

              {/* Stats info */}
              <div className="mb-6">
                <span className="text-xs text-textMain/50 font-mono block uppercase tracking-wider">{profile.statName}</span>
                <span className="text-4xl font-display font-black text-white block mt-1 tracking-tighter">
                  {profile.statValue}
                </span>
              </div>

              {/* Mini Metrics List */}
              <div className="border-t border-white/5 pt-4 mb-6 space-y-2">
                {profile.metrics.map((metric, i) => (
                  <div key={i} className="flex justify-between items-center text-xs">
                    <span className="text-textMain/50">{metric.label}</span>
                    <span className="font-mono text-white font-semibold">{metric.val}</span>
                  </div>
                ))}
              </div>

              {/* Action */}
              <a 
                href={profile.url}
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full inline-flex items-center justify-between py-2 px-3 rounded-lg text-xs font-mono text-textMain/70 hover:text-white bg-white/[0.02] border border-white/5 group-hover:border-accent/15 transition-all hover:bg-accent/10"
              >
                <span>View Live Profile</span>
                <ChevronRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
