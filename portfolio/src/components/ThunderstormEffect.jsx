import { useEffect, useState, useRef } from 'react';

export default function ThunderstormEffect() {
  const [flash, setFlash] = useState(false);
  const [bolt, setBolt] = useState(null);

  useEffect(() => {
    let flashTimeout;
    let boltTimeout;
    let isActive = true;

    const triggerLightning = () => {
      if (!isActive) return;

      // 1. Background flash
      setFlash(true);
      flashTimeout = setTimeout(() => setFlash(false), 100 + Math.random() * 150);

      // 2. Select a random lightning bolt shape
      const boltPaths = [
        "M 100 0 L 95 30 L 105 25 L 90 60 L 100 55 L 85 100", // Jagged left
        "M 100 0 L 105 25 L 98 20 L 108 55 L 100 50 L 105 100", // Jagged right
        "M 100 0 L 90 20 L 100 15 L 85 50 L 95 45 L 80 100", // Heavily left-leaning
        "M 100 0 L 110 30 L 100 25 L 115 60 L 105 55 L 110 100" // Heavily right-leaning
      ];
      
      const randomPath = boltPaths[Math.floor(Math.random() * boltPaths.length)];
      const randomX = 15 + Math.random() * 70; // Position percentage horizontally
      const randomWidth = 40 + Math.random() * 80;

      setBolt({
        path: randomPath,
        x: randomX,
        width: randomWidth
      });

      // Reset bolt after a short flash duration
      boltTimeout = setTimeout(() => {
        setBolt(null);
      }, 250);

      // Schedule next storm strike in 4-8 seconds
      const nextStrike = 4000 + Math.random() * 4000;
      setTimeout(triggerLightning, nextStrike);
    };

    // Start storm loop after 2 seconds
    const startTimeout = setTimeout(triggerLightning, 2000);

    return () => {
      isActive = false;
      clearTimeout(startTimeout);
      clearTimeout(flashTimeout);
      clearTimeout(boltTimeout);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 select-none rounded-3xl">
      {/* Background Dark Overlay */}
      <div className="absolute inset-0 bg-black/40 transition-colors duration-500" />

      {/* Screen Lightning Flash Overlay */}
      <div 
        className={`absolute inset-0 bg-accent-purple/10 transition-opacity duration-75 mix-blend-screen pointer-events-none ${
          flash ? 'opacity-100' : 'opacity-0'
        }`} 
      />

      {/* Render Lightning Bolt */}
      {bolt && (
        <svg 
          className="absolute top-0 h-full opacity-70 filter drop-shadow-[0_0_15px_rgba(168,85,247,0.7)] stroke-accent-purple"
          style={{ 
            left: `${bolt.x}%`, 
            width: `${bolt.width}px` 
          }}
          viewBox="0 0 200 100"
          preserveAspectRatio="none"
          fill="none"
          strokeWidth="2"
        >
          {/* Outer glow stroke */}
          <path d={bolt.path} />
          {/* Core white stroke */}
          <path d={bolt.path} stroke="#fff" strokeWidth="0.7" className="opacity-90" />
        </svg>
      )}

      {/* Rain animation overlay */}
      <div className="absolute inset-0 opacity-12 pointer-events-none">
        <div className="w-full h-full bg-rain animate-rain" />
      </div>
    </div>
  );
}
