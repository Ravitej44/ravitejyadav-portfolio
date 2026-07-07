import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const Cursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const follower = followerRef.current;
    if (!dot || !follower) return;

    // Set initial offscreen positions
    gsap.set([dot, follower], { xPercent: -50, yPercent: -50, x: -100, y: -100 });

    const mouse = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      // Position center dot instantly
      gsap.set(dot, { x: mouse.x, y: mouse.y });
    };

    window.addEventListener('mousemove', onMouseMove);

    // Follower smooth lagging logic via ticker
    const tick = () => {
      const dt = 1.0 - Math.pow(1.0 - 0.16, gsap.ticker.deltaRatio());
      pos.x += (mouse.x - pos.x) * dt;
      pos.y += (mouse.y - pos.y) * dt;
      gsap.set(follower, { x: pos.x, y: pos.y });
    };

    gsap.ticker.add(tick);

    // Watch for hovering interactive items
    const handleMouseEnter = () => document.body.classList.add('cursor-hover');
    const handleMouseLeave = () => document.body.classList.remove('cursor-hover');

    const updateHoverables = () => {
      const hoverables = document.querySelectorAll('a, button, .btn, input, textarea, select, [role="button"]');
      hoverables.forEach(el => {
        el.addEventListener('mouseenter', handleMouseEnter);
        el.addEventListener('mouseleave', handleMouseLeave);
      });
    };

    // Initial setup
    updateHoverables();

    // Re-check periodically for dynamic elements
    const interval = setInterval(updateHoverables, 1000);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      gsap.ticker.remove(tick);
      clearInterval(interval);
      document.body.classList.remove('cursor-hover');
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="custom-cursor fixed pointer-events-none" />
      <div ref={followerRef} className="custom-cursor-follower fixed pointer-events-none" />
    </>
  );
};
