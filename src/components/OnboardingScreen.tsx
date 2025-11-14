import React from 'react';
import { BaptCoinMascot } from './BaptCoinMascot';
import { Button } from './ui/button';

interface OnboardingScreenProps {
  onGetStarted?: () => void;
}

export function OnboardingScreen({ onGetStarted }: OnboardingScreenProps) {
  return (
    <div className="min-h-screen bg-[var(--dark-bg)] relative overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--dark-bg)] via-[var(--dark-card)] to-[var(--dark-bg)]"></div>
      
      {/* Animated background elements */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-[var(--neon-turquoise)] rounded-full animate-pulse opacity-60"></div>
      <div className="absolute top-40 right-16 w-1 h-1 bg-[var(--neon-purple)] rounded-full animate-pulse opacity-40"></div>
      <div className="absolute bottom-32 left-20 w-1.5 h-1.5 bg-[var(--neon-turquoise)] rounded-full animate-pulse opacity-50"></div>
      <div className="absolute bottom-60 right-8 w-1 h-1 bg-[var(--neon-purple)] rounded-full animate-pulse opacity-30"></div>
      
      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-between min-h-screen px-8 py-12">
        {/* Top section with mascot */}
        <div className="flex-1 flex flex-col items-center justify-center space-y-8">
          {/* Mascot */}
          <div className="relative">
            {/* Glow ring around mascot */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--neon-turquoise)] to-[var(--neon-purple)] opacity-10 blur-2xl scale-150 animate-pulse"></div>
            <BaptCoinMascot />
          </div>
          
          {/* Headline */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-white leading-tight">
              Hey, I'm{' '}
              <span className="bg-gradient-to-r from-[var(--neon-turquoise)] to-[var(--neon-purple)] bg-clip-text text-transparent">
                bapt Coin
              </span>{' '}
              🤖
            </h1>
            <p className="text-xl text-gray-300 font-medium">
              Your Money Brain
            </p>
          </div>
          
          {/* Subtitle */}
          <div className="text-center max-w-sm">
            <p className="text-gray-400 leading-relaxed">
              AI-powered financial intelligence that learns, adapts, and helps you make smarter money decisions.
            </p>
          </div>
        </div>
        
        {/* Bottom section with CTA button */}
        <div className="w-full max-w-sm">
          <Button 
            onClick={onGetStarted}
            className="w-full h-14 bg-gradient-to-r from-[var(--neon-turquoise)] to-[var(--neon-purple)] hover:from-[var(--neon-purple)] hover:to-[var(--neon-turquoise)] text-white border-0 shadow-2xl relative overflow-hidden group transition-all duration-300 transform hover:scale-105"
            size="lg"
          >
            {/* Button glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--neon-turquoise)] to-[var(--neon-purple)] opacity-50 blur-xl group-hover:opacity-70 transition-opacity duration-300"></div>
            
            {/* Button content */}
            <span className="relative z-10 font-semibold text-lg">
              Get Started
            </span>
            
            {/* Animated shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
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
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-[var(--neon-turquoise)]/10 to-transparent"></div>
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-[var(--neon-purple)]/10 to-transparent"></div>
        <div className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-[var(--neon-turquoise)]/10 to-transparent"></div>
        <div className="absolute bottom-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-[var(--neon-purple)]/10 to-transparent"></div>
      </div>
    </div>
  );
}