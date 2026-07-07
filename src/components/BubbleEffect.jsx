import React from 'react';

const BubbleEffect = () => {
  const bubbles = Array.from({ length: 15 });

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {bubbles.map((_, i) => {
        const left = `${(i * 7 + Math.random() * 5) % 100}%`;
        const size = `${Math.random() * 15 + 8}px`;
        const delay = `${Math.random() * 10}s`;
        const duration = `${Math.random() * 12 + 10}s`;
        const opacity = Math.random() * 0.25 + 0.05;

        // alternate animations
        const animationClass = i % 3 === 0 
          ? 'animate-float-bubble-1' 
          : i % 3 === 1 
            ? 'animate-float-bubble-2' 
            : 'animate-float-bubble-3';

        return (
          <div
            key={i}
            className={`absolute bottom-0 rounded-full bg-gradient-to-tr from-secondary/30 to-accent/20 border border-white/20 ${animationClass}`}
            style={{
              left,
              width: size,
              height: size,
              animationDelay: delay,
              animationDuration: duration,
              opacity: opacity,
            }}
          />
        );
      })}
    </div>
  );
};

export default BubbleEffect;
