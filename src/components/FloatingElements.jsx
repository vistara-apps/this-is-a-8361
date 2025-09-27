import React from 'react';

const FloatingElements = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* Floating geometric shapes */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-lg rotate-45 animate-float"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-accent-500/20 rounded-full animate-pulse-slow"></div>
      <div className="absolute bottom-40 left-20 w-12 h-12 bg-primary-500/20 rounded-lg rotate-12 animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-20 right-40 w-24 h-24 bg-white/5 rounded-full animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
      
      {/* Central isometric elements */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          {/* Main platform */}
          <div className="w-32 h-32 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full opacity-20 animate-pulse-slow"></div>
          
          {/* Floating shields */}
          <div className="absolute -top-8 -left-8 w-12 h-12 bg-accent-500/30 rounded-lg rotate-12 animate-float"></div>
          <div className="absolute -top-4 -right-12 w-8 h-8 bg-white/20 rounded-full animate-float" style={{ animationDelay: '1.5s' }}></div>
          <div className="absolute -bottom-6 -right-6 w-10 h-10 bg-primary-400/30 rounded-lg rotate-45 animate-float" style={{ animationDelay: '3s' }}></div>
        </div>
      </div>

      {/* Particle effects */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-white/30 rounded-full animate-pulse-slow"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
          }}
        ></div>
      ))}
    </div>
  );
};

export default FloatingElements;