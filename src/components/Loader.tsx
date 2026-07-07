import { useEffect, useState } from 'react';
import gsap from 'gsap';

interface LoaderProps {
  onComplete: () => void;
}

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Progress counter animation
    const counterObj = { value: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        // Exit animation for loader
        gsap.to('.loader-container', {
          yPercent: -100,
          duration: 0.8,
          ease: 'power4.inOut',
          onComplete: onComplete
        });
      }
    });

    tl.to(counterObj, {
      value: 100,
      duration: 2.2,
      ease: 'power2.out',
      onUpdate: () => {
        setProgress(Math.floor(counterObj.value));
      }
    });

    // Subtitle text reveal
    gsap.fromTo('.loader-subtitle', 
      { opacity: 0, y: 15 },
      { opacity: 0.7, y: 0, duration: 0.8, delay: 0.2, ease: 'power2.out' }
    );

    // Glow ring rotation
    gsap.to('.loader-glow', {
      rotate: 360,
      duration: 2,
      repeat: -1,
      ease: 'none'
    });

  }, [onComplete]);

  return (
    <div className="loader-container fixed inset-0 bg-[#050816] z-[9999] flex flex-col justify-center items-center">
      <div className="relative flex flex-col justify-center items-center">
        {/* Glow ring */}
        <div className="loader-glow w-32 h-32 rounded-full border-2 border-transparent border-t-primary border-b-accent opacity-75 filter blur-xs absolute"></div>
        
        {/* Text logo */}
        <h1 className="text-3xl font-display font-extrabold tracking-wider z-10 text-white select-none">
          RAVITEJ<span className="text-gradient-purple-cyan font-display">.</span>
        </h1>
        
        {/* Progress percent */}
        <span className="text-6xl font-display font-black text-white mt-8 tracking-tighter w-24 text-center select-none opacity-90">
          {progress}%
        </span>

        {/* Subtitle */}
        <p className="loader-subtitle text-xs font-mono uppercase tracking-[0.25em] text-textSub mt-4 select-none">
          Initializing Engine
        </p>
      </div>
    </div>
  );
};
