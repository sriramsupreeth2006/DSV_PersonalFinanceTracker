import React from 'react';
import { WavingRodoCoin } from './WavingRodoCoin';
import { Button } from './ui/button';

interface PathSelectionScreenProps {
  onSelectLogin?: () => void;
  onSelectSignup?: () => void;
}

export function PathSelectionScreen({ onSelectLogin, onSelectSignup }: PathSelectionScreenProps) {
  return (
    <div className="min-h-screen bg-[var(--dark-bg)] relative overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--dark-bg)] via-[var(--dark-card)] to-[var(--dark-bg)]"></div>
      
      {/* Animated background elements */}
      <div className="absolute top-16 left-8 w-1.5 h-1.5 bg-[var(--neon-turquoise)] rounded-full animate-pulse opacity-50"></div>
      <div className="absolute top-32 right-12 w-1 h-1 bg-[var(--neon-purple)] rounded-full animate-pulse opacity-30"></div>
      <div className="absolute bottom-48 left-16 w-1 h-1 bg-[var(--neon-turquoise)] rounded-full animate-pulse opacity-40"></div>
      <div className="absolute bottom-72 right-6 w-1.5 h-1.5 bg-[var(--neon-purple)] rounded-full animate-pulse opacity-60"></div>
      
      {/* Main content */}
      <div className="relative z-10 flex flex-col min-h-screen px-6 py-8">
        {/* Top section with mascot */}
        <div className="flex-1 flex flex-col items-center justify-center space-y-8">
          <div className="relative mb-4">
            {/* Glow ring around mascot */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--neon-turquoise)] to-[var(--neon-purple)] opacity-10 blur-2xl scale-125 animate-pulse"></div>
            <WavingRodoCoin />
          </div>
          
          <div className="text-center space-y-4">
            <h1 className="text-3xl text-white mb-2">
              Choose your path
            </h1>
            <p className="text-gray-400 max-w-sm">
              Ready to take control of your financial future? Let's get you started with Rodo Coin.
            </p>
          </div>
        </div>
        
        {/* Bottom section with auth buttons */}
        <div className="space-y-4">
          {/* Log In Button */}
          <Button 
            onClick={onSelectLogin}
            className="w-full h-14 bg-gradient-to-r from-[var(--neon-turquoise)] to-[var(--neon-purple)] hover:from-[var(--neon-purple)] hover:to-[var(--neon-turquoise)] text-white border-0 shadow-2xl relative overflow-hidden group transition-all duration-300 transform hover:scale-105"
            size="lg"
          >
            {/* Button glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--neon-turquoise)] to-[var(--neon-purple)] opacity-50 blur-xl group-hover:opacity-70 transition-opacity duration-300"></div>
            
            {/* Button content */}
            <span className="relative z-10 font-semibold text-lg">
              Log In
            </span>
            
            {/* Animated shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
          </Button>

          {/* Sign Up Button */}
          <Button 
            onClick={onSelectSignup}
            variant="outline"
            className="w-full h-14 bg-transparent border-2 border-[var(--neon-purple)] text-[var(--neon-purple)] hover:bg-[var(--neon-purple)]/10 hover:border-[var(--neon-purple)] shadow-lg relative overflow-hidden group transition-all duration-300 transform hover:scale-105"
            size="lg"
          >
            {/* Button glow effect */}
            <div className="absolute inset-0 bg-[var(--neon-purple)] opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            
            {/* Button content */}
            <span className="relative z-10 font-semibold text-lg">
              Sign Up
            </span>
            
            {/* Animated shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
          </Button>
          
          {/* Terms text */}
          <p className="text-center text-xs text-gray-500 mt-4 leading-relaxed">
            By continuing, you agree to our{' '}
            <span className="text-[var(--neon-turquoise)] hover:underline cursor-pointer">
              Terms of Service
            </span>{' '}
            and{' '}
            <span className="text-[var(--neon-turquoise)] hover:underline cursor-pointer">
              Privacy Policy
            </span>
          </p>
        </div>
      </div>
      
      {/* Decorative grid lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-px h-full bg-gradient-to-b from-transparent via-[var(--neon-turquoise)]/5 to-transparent"></div>
        <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-[var(--neon-purple)]/5 to-transparent"></div>
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-[var(--neon-turquoise)]/5 to-transparent"></div>
        <div className="absolute bottom-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-[var(--neon-purple)]/5 to-transparent"></div>
      </div>
    </div>
  );
}