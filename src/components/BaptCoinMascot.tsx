import React from 'react';

export function BaptCoinMascot() {
  return (
    <div className="relative w-32 h-32 mx-auto">
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--neon-turquoise)] to-[var(--neon-purple)] opacity-20 blur-xl animate-pulse"></div>
      
      {/* Main coin body */}
      <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-[var(--neon-gold)] via-yellow-400 to-yellow-600 border-4 border-yellow-300 shadow-2xl">
        {/* Inner circle with shine */}
        <div className="absolute inset-2 rounded-full bg-gradient-to-br from-yellow-200 to-[var(--neon-gold)] shadow-inner">
          {/* Shine effect */}
          <div className="absolute top-2 left-2 w-6 h-6 rounded-full bg-white opacity-40 blur-sm"></div>
          
          {/* Eyes */}
          <div className="absolute top-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
            {/* Left eye */}
            <div className="relative">
              <div className="w-4 h-4 rounded-full bg-gray-800 border-2 border-[var(--neon-turquoise)] shadow-lg">
                <div className="absolute top-0.5 left-0.5 w-2 h-2 rounded-full bg-[var(--neon-turquoise)] animate-pulse"></div>
                <div className="absolute top-1 left-1 w-1 h-1 rounded-full bg-white opacity-80"></div>
              </div>
            </div>
            
            {/* Right eye */}
            <div className="relative">
              <div className="w-4 h-4 rounded-full bg-gray-800 border-2 border-[var(--neon-turquoise)] shadow-lg">
                <div className="absolute top-0.5 left-0.5 w-2 h-2 rounded-full bg-[var(--neon-turquoise)] animate-pulse"></div>
                <div className="absolute top-1 left-1 w-1 h-1 rounded-full bg-white opacity-80"></div>
              </div>
            </div>
          </div>
          
          {/* Smile */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
            <div className="w-8 h-4 border-b-4 border-gray-700 rounded-b-full"></div>
          </div>
          
          {/* Circuit patterns */}
          <div className="absolute top-4 right-4 w-1 h-4 bg-[var(--neon-turquoise)] opacity-60 rounded-full"></div>
          <div className="absolute bottom-4 left-4 w-1 h-4 bg-[var(--neon-purple)] opacity-60 rounded-full"></div>
        </div>
      </div>
      
      {/* Left robo arm */}
      <div className="absolute top-12 -left-6 w-8 h-3 bg-gradient-to-r from-gray-600 to-gray-400 rounded-full shadow-lg transform rotate-12">
        <div className="absolute -left-2 top-0.5 w-4 h-2 bg-gradient-to-r from-gray-500 to-gray-300 rounded-full"></div>
        <div className="absolute -left-4 top-0.5 w-2 h-2 bg-[var(--neon-turquoise)] rounded-full animate-pulse"></div>
      </div>
      
      {/* Right robo arm */}
      <div className="absolute top-12 -right-6 w-8 h-3 bg-gradient-to-r from-gray-400 to-gray-600 rounded-full shadow-lg transform -rotate-12">
        <div className="absolute -right-2 top-0.5 w-4 h-2 bg-gradient-to-r from-gray-300 to-gray-500 rounded-full"></div>
        <div className="absolute -right-4 top-0.5 w-2 h-2 bg-[var(--neon-purple)] rounded-full animate-pulse"></div>
      </div>
    </div>
  );
}