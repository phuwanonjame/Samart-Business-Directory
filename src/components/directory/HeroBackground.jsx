import React from 'react';

export default function HeroBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-slate-50 to-indigo-50" />
      
      {/* Blurred city image overlay */}
      <div 
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(2px)'
        }}
      />
      
      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-white/80" />
      
      {/* Floating orbs */}
      <div className="absolute top-20 left-[15%] w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float" />
      <div className="absolute top-40 right-[10%] w-96 h-96 bg-blue-400/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-20 left-[40%] w-80 h-80 bg-indigo-300/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(37,99,235,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(37,99,235,1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />
    </div>
  );
}