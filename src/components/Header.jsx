import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import LoginOptions from './LoginOptions';

const Header = ({ isDark, onThemeToggle }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLoginOptions, setShowLoginOptions] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img 
              src="/WL-Logo.jpg" 
              alt="Workla" 
              className="w-8 h-8 rounded-lg"
            />
            <span className="text-xl font-bold text-primary dark:text-white">
              Workla
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/jobs" className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-colors">
              Jobs
            </Link>
            <a href="#how-it-works" className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-colors">
              How It Works
            </a>
            <a href="#employers" className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-colors">
              For Employers
            </a>
            <a href="#help" className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-colors">
              Help
            </a>
          </nav>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            <ThemeToggle isDark={isDark} onToggle={onThemeToggle} />
            <div className="relative">
              <button 
                onClick={() => setShowLoginOptions(!showLoginOptions)}
                className="hidden md:flex items-center space-x-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white px-4 py-2 rounded-lg transition-colors"
              >
                <span>Login</span>
              </button>
              {showLoginOptions && <LoginOptions onOptionClick={() => setShowLoginOptions(false)} />}
            </div>
            <button 
              onClick={() => {
                const finalCTA = document.getElementById('final-cta');
                if (finalCTA) {
                  finalCTA.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="hidden md:flex items-center space-x-2 bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download App</span>
            </button>
            
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-700 dark:text-gray-300"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-700">
            <nav className="flex flex-col space-y-4">
              <Link to="/jobs" className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-colors">
                Jobs
              </Link>
              <a href="#how-it-works" className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-colors">
                How It Works
              </a>
              <a href="#employers" className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-colors">
                For Employers
              </a>
              <a href="#help" className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-colors">
                Help
              </a>
              <Link to="/login/applicant" className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-colors">
                Applicant Login
              </Link>
              <Link to="/login/employer" className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-colors">
                Employer Login
              </Link>
              <button 
                onClick={() => {
                  const finalCTA = document.getElementById('final-cta');
                  if (finalCTA) {
                    finalCTA.scrollIntoView({ behavior: 'smooth' });
                  }
                  setIsMenuOpen(false);
                }}
                className="flex items-center justify-center space-x-2 bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg transition-colors w-full"
              >
                <Download className="w-4 h-4" />
                <span>Download App</span>
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;