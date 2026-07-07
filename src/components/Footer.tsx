import { Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-[#050816] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left side Logo */}
        <div className="flex flex-col items-center md:items-start">
          <a href="#home" className="text-2xl font-display font-black tracking-wider text-white">
            RY<span className="text-accent font-display">.</span>
          </a>
          <p className="text-[10px] font-mono text-textMain/30 uppercase mt-1 tracking-widest">
            Futuristic Software Engineering
          </p>
        </div>

        {/* Center Quick Link tags */}
        <div className="flex gap-6 text-xs font-mono uppercase tracking-wider text-textMain/50">
          <a href="#about" className="hover:text-accent transition-colors">About</a>
          <a href="#skills" className="hover:text-accent transition-colors">Skills</a>
          <a href="#projects" className="hover:text-accent transition-colors">Projects</a>
          <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
        </div>

        {/* Right side Credits */}
        <div className="flex flex-col items-center md:items-end text-xs text-textMain/40 font-mono">
          <span>&copy; {new Date().getFullYear()} Ravitej Yadav. All rights reserved.</span>
          <span className="flex items-center gap-1.5 mt-1 text-[10px] text-textMain/30">
            Designed &amp; Engineered with <Heart size={10} className="text-red-500 fill-red-500" /> by <span className="font-bold text-textMain/50">Ravitej Yadav</span>
          </span>
        </div>

      </div>
    </footer>
  );
};
