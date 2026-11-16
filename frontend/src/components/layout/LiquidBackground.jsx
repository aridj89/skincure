import React from 'react';

export const LiquidBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
      {/* Background Live Liquid Video (v1.mp4) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover scale-105 transition-all duration-1000"
        poster="/liquid-background.jpg"
      >
        <source src="/v1.mp4" type="video/mp4" />
      </video>

      {/* Fluid Color Layers & Radiant Gradients for Liquid Glass depth */}
      <div className="absolute inset-0 bg-gradient-to-tr from-sky-950/40 via-cyan-900/25 to-sky-500/30 mix-blend-overlay" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/25 via-transparent to-sky-950/50" />

      {/* Ambient subtle blur to soften caustics behind frosted glass cards */}
      <div className="absolute inset-0 backdrop-blur-[2px] bg-sky-950/15" />

      {/* Floating Animated Liquid Specular Highlights */}
      <div 
        className="liquid-orb w-[500px] h-[500px] -top-28 -left-20 bg-gradient-to-br from-cyan-300/30 to-sky-500/20 animate-float-slow"
        style={{ animationDuration: '18s' }}
      />
      <div 
        className="liquid-orb w-[600px] h-[600px] top-1/3 -right-40 bg-gradient-to-tl from-blue-600/25 to-cyan-400/20 animate-float-medium"
        style={{ animationDuration: '15s' }}
      />

      {/* Micro texture */}
      <div 
        className="absolute inset-0 opacity-[0.035] mix-blend-color-dodge" 
        style={{
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.8) 1px, transparent 0)`,
          backgroundSize: '24px 24px'
        }}
      />
    </div>
  );
};
