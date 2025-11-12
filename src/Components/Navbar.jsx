import React, { useState } from "react";

const Navbar = ({ darkMode, setDarkMode, user, onLogout, activeSection, setActiveSection }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Update active section immediately when clicked
      setActiveSection(sectionId);
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'employee-directory', label: 'Directory' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-4 sm:px-6 py-4 flex justify-between items-center shadow-lg sticky top-0 z-50">
      {/* Logo */}
      <div className="flex items-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 mr-2"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
        <h1 className="text-xl sm:text-2xl font-bold">Employee Directory</h1>
      </div>
      
      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center space-x-6">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className={`hover:text-blue-200 transition-colors duration-200 font-medium ${
              activeSection === item.id 
                ? 'text-blue-200 font-semibold underline underline-offset-4' 
                : ''
            }`}
            aria-label={`Navigate to ${item.label}`}
            aria-current={activeSection === item.id ? 'page' : undefined}
          >
            {item.label}
          </button>
        ))}
        
        {user && (
          <div className="flex items-center space-x-4 border-l border-blue-500 pl-4 ml-4">
            <span className="text-blue-200 text-sm">Welcome, {user.split('@')[0]}</span>
            <button
              onClick={onLogout}
              className="bg-blue-500 hover:bg-blue-400 px-3 py-1 rounded-lg transition-colors duration-200 text-sm"
              aria-label="Logout"
            >
              Logout
            </button>
          </div>
        )}
        
        {/* Dark Mode Toggle - Moved to the right */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full bg-blue-500 hover:bg-blue-400 transition-colors duration-200 ml-4"
          aria-label="Toggle dark mode"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>

      {/* Mobile Menu Button */}
      <div className="flex md:hidden items-center space-x-4">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full bg-blue-500 hover:bg-blue-400 transition-colors duration-200"
          aria-label="Toggle dark mode"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
        
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-lg bg-blue-500 hover:bg-blue-400 transition-colors duration-200"
          aria-label="Toggle menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-blue-600 md:hidden shadow-lg">
          <div className="px-4 py-2 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left px-4 py-2 rounded-lg transition-colors duration-200 ${
                  activeSection === item.id 
                    ? 'bg-blue-500 text-white font-semibold' 
                    : 'text-blue-100 hover:bg-blue-500'
                }`}
                aria-label={`Navigate to ${item.label}`}
              >
                {item.label}
              </button>
            ))}
            {user && (
              <div className="border-t border-blue-500 pt-2 mt-2">
                <div className="px-4 py-2 text-blue-200 text-sm">
                  Welcome, {user.split('@')[0]}
                </div>
                <button
                  onClick={onLogout}
                  className="w-full text-left px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-400 transition-colors duration-200"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;