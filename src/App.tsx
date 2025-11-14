import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { OnboardingScreen } from './components/OnboardingScreen';
import { PathSelectionScreen } from './components/PathSelectionScreen';
import { LoginScreen } from './components/LoginScreen';
import { SignupScreen } from './components/SignupScreen';
import { UserDashboardScreen } from './components/UserDashboardScreen';
import { PersonalPlanningScreen } from './components/PersonalPlanningScreen';
import { InvestingPlansScreen } from './components/InvestingPlansScreen';
import { SmartSpendingScreen } from './components/SmartSpendingScreen';

type Screen = 'onboarding' | 'path-selection' | 'login' | 'signup' | 'dashboard' | 'planning' | 'investing' | 'spending';

interface UserData {
  name: string;
  email: string;
  monthlyIncome: number;
  currentSavings: number;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('onboarding');
  const [userData, setUserData] = useState<UserData>({
    name: '',
    email: '',
    monthlyIncome: 0,
    currentSavings: 0
  });

  const goToPathSelection = () => {
    setCurrentScreen('path-selection');
  };

  const goToLogin = () => {
    setCurrentScreen('login');
  };

  const goToSignup = () => {
    setCurrentScreen('signup');
  };

  const goBackToPathSelection = () => {
    setCurrentScreen('path-selection');
  };

  const goToDashboard = () => {
    setCurrentScreen('dashboard');
  };

  const goToPlanning = (income: number, savings: number) => {
    setUserData(prev => ({ ...prev, monthlyIncome: income, currentSavings: savings }));
    setCurrentScreen('planning');
  };

  const goToInvesting = (profile: any) => {
    setUserData(prev => ({ 
      ...prev, 
      monthlyIncome: profile.monthlyIncome, 
      currentSavings: profile.currentSavings 
    }));
    setCurrentScreen('investing');
  };

  const goToSpending = () => {
    setCurrentScreen('spending');
  };

  const goBackToDashboard = () => {
    setCurrentScreen('dashboard');
  };

  const handleLogin = (email: string, password: string) => {
    console.log('Login attempt:', { email, password });
    // Mock successful login
    setUserData(prev => ({ ...prev, email, name: 'Alex Johnson' }));
    setCurrentScreen('dashboard');
  };

  const handleSignup = (name: string, email: string, password: string) => {
    console.log('Signup attempt:', { name, email, password });
    // Mock successful signup
    setUserData(prev => ({ ...prev, name, email }));
    setCurrentScreen('dashboard');
  };

  const screenVariants = {
    initial: {
      x: '100%',
      opacity: 0,
    },
    animate: {
      x: 0,
      opacity: 1,
    },
    exit: {
      x: '-100%',
      opacity: 0,
    },
  };

  const transition = {
    type: 'tween',
    ease: [0.25, 0.25, 0.25, 1],
    duration: 0.6,
  };

  return (
    <div className="dark">
      <AnimatePresence mode="wait">
        {currentScreen === 'onboarding' && (
          <motion.div
            key="onboarding"
            variants={screenVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={transition}
            className="absolute inset-0"
          >
            <OnboardingScreen onGetStarted={goToPathSelection} />
          </motion.div>
        )}
        
        {currentScreen === 'path-selection' && (
          <motion.div
            key="path-selection"
            variants={screenVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={transition}
            className="absolute inset-0"
          >
            <PathSelectionScreen 
              onSelectLogin={goToLogin}
              onSelectSignup={goToSignup}
            />
          </motion.div>
        )}
        
        {currentScreen === 'login' && (
          <motion.div
            key="login"
            variants={screenVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={transition}
            className="absolute inset-0"
          >
            <LoginScreen 
              onBack={goBackToPathSelection}
              onLogin={handleLogin}
            />
          </motion.div>
        )}
        
        {currentScreen === 'signup' && (
          <motion.div
            key="signup"
            variants={screenVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={transition}
            className="absolute inset-0"
          >
            <SignupScreen 
              onBack={goBackToPathSelection}
              onSignup={handleSignup}
            />
          </motion.div>
        )}

        {currentScreen === 'dashboard' && (
          <motion.div
            key="dashboard"
            variants={screenVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={transition}
            className="absolute inset-0"
          >
            <UserDashboardScreen 
              onNavigateToPlanning={goToPlanning}
              onNavigateToInvesting={goToInvesting}
              onNavigateToSpending={goToSpending}
              userEmail={userData.email}
              userName={userData.name}
            />
          </motion.div>
        )}

        {currentScreen === 'planning' && (
          <motion.div
            key="planning"
            variants={screenVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={transition}
            className="absolute inset-0"
          >
            <PersonalPlanningScreen 
              onBack={goBackToDashboard}
              monthlyIncome={userData.monthlyIncome}
              currentSavings={userData.currentSavings}
            />
          </motion.div>
        )}

        {currentScreen === 'investing' && (
          <motion.div
            key="investing"
            variants={screenVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={transition}
            className="absolute inset-0"
          >
            <InvestingPlansScreen 
              onBack={goBackToDashboard}
              userSavings={userData.currentSavings}
            />
          </motion.div>
        )}

        {currentScreen === 'spending' && (
          <motion.div
            key="spending"
            variants={screenVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={transition}
            className="absolute inset-0"
          >
            <SmartSpendingScreen 
              onBack={goBackToDashboard}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}