import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { ArrowLeft } from 'lucide-react';

interface SignupScreenProps {
  onBack?: () => void;
  onSignup?: (name: string, email: string, password: string) => void;
}

export function SignupScreen({ onBack, onSignup }: SignupScreenProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSignup?.(name, email, password);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--dark-bg)] relative overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--dark-bg)] via-[var(--dark-card)] to-[var(--dark-bg)]"></div>
      
      {/* Animated background elements */}
      <div className="absolute top-20 left-12 w-1 h-1 bg-[var(--neon-turquoise)] rounded-full animate-pulse opacity-40"></div>
      <div className="absolute top-48 right-8 w-1.5 h-1.5 bg-[var(--neon-purple)] rounded-full animate-pulse opacity-50"></div>
      <div className="absolute bottom-32 left-6 w-1 h-1 bg-[var(--neon-turquoise)] rounded-full animate-pulse opacity-30"></div>
      
      {/* Main content */}
      <div className="relative z-10 min-h-screen px-6 py-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-800/50"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-2xl text-white ml-4">Sign Up</h1>
        </div>

        {/* Signup Form */}
        <div className="max-w-sm mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-white">Full Name</Label>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className={`h-12 bg-[var(--dark-card)] border-gray-600 text-white placeholder-gray-400 focus:border-[var(--neon-purple)] focus:ring-[var(--neon-purple)]/20 ${
                  errors.name ? 'border-red-500' : ''
                }`}
              />
              {errors.name && <p className="text-red-400 text-sm">{errors.name}</p>}
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className={`h-12 bg-[var(--dark-card)] border-gray-600 text-white placeholder-gray-400 focus:border-[var(--neon-purple)] focus:ring-[var(--neon-purple)]/20 ${
                  errors.email ? 'border-red-500' : ''
                }`}
              />
              {errors.email && <p className="text-red-400 text-sm">{errors.email}</p>}
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-white">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className={`h-12 bg-[var(--dark-card)] border-gray-600 text-white placeholder-gray-400 focus:border-[var(--neon-purple)] focus:ring-[var(--neon-purple)]/20 ${
                  errors.password ? 'border-red-500' : ''
                }`}
              />
              {errors.password && <p className="text-red-400 text-sm">{errors.password}</p>}
            </div>

            {/* Confirm Password Field */}
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-white">Confirm Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                className={`h-12 bg-[var(--dark-card)] border-gray-600 text-white placeholder-gray-400 focus:border-[var(--neon-purple)] focus:ring-[var(--neon-purple)]/20 ${
                  errors.confirmPassword ? 'border-red-500' : ''
                }`}
              />
              {errors.confirmPassword && <p className="text-red-400 text-sm">{errors.confirmPassword}</p>}
            </div>

            {/* Password Requirements */}
            <div className="text-xs text-gray-400 space-y-1">
              <p>Password must contain:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li className={password.length >= 8 ? 'text-green-400' : ''}>At least 8 characters</li>
                <li className={/[A-Z]/.test(password) ? 'text-green-400' : ''}>One uppercase letter</li>
                <li className={/[0-9]/.test(password) ? 'text-green-400' : ''}>One number</li>
              </ul>
            </div>

            {/* Sign Up Button */}
            <Button 
              type="submit"
              className="w-full h-14 bg-gradient-to-r from-[var(--neon-purple)] to-[var(--neon-turquoise)] hover:from-[var(--neon-turquoise)] hover:to-[var(--neon-purple)] text-white border-0 shadow-2xl relative overflow-hidden group transition-all duration-300 transform hover:scale-105"
              size="lg"
            >
              {/* Button glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--neon-purple)] to-[var(--neon-turquoise)] opacity-50 blur-xl group-hover:opacity-70 transition-opacity duration-300"></div>
              
              {/* Button content */}
              <span className="relative z-10 font-semibold text-lg">
                Sign Up
              </span>
              
              {/* Animated shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
            </Button>
          </form>

          {/* Terms and Privacy */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500 leading-relaxed">
              By signing up, you agree to our{' '}
              <span className="text-[var(--neon-turquoise)] hover:underline cursor-pointer">
                Terms of Service
              </span>{' '}
              and{' '}
              <span className="text-[var(--neon-turquoise)] hover:underline cursor-pointer">
                Privacy Policy
              </span>
            </p>
          </div>

          {/* Login prompt */}
          <div className="text-center mt-8">
            <p className="text-gray-400">
              Already have an account?{' '}
              <button
                onClick={onBack}
                className="text-[var(--neon-turquoise)] hover:underline font-medium"
              >
                Log in
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}