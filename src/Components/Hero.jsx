import React, { useState, useEffect } from "react";

const Hero = () => {
  const [currentText, setCurrentText] = useState(0);
  const [fade, setFade] = useState(true);

  const texts = [
    "Find colleagues in seconds",
    "Connect with your team",
    "Search by name, department, or email",
    "Streamline workplace communication"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentText((prev) => (prev + 1) % texts.length);
        setFade(true);
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, [texts.length]);

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-100 dark:bg-gradient-to-br dark:from-gray-900 dark:via-gray-800 dark:to-blue-900 text-center py-20 px-4">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-10 animate-float"
            style={{
              width: `${Math.random() * 100 + 50}px`,
              height: `${Math.random() * 100 + 50}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              backgroundColor: ['#3B82F6', '#6366F1', '#8B5CF6', '#EC4899', '#10B981'][i % 5],
              animationDelay: `${i * 2}s`,
              animationDuration: `${15 + i * 5}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white shadow-lg mb-6 dark:bg-gray-800">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-800 dark:text-white animate-slide-down">
          Employee <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">Directory</span>
        </h1>
        
        <p className="text-2xl md:text-3xl text-gray-600 mb-8 dark:text-gray-300 font-light animate-slide-down" style={{ animationDelay: '0.2s' }}>
          Your gateway to seamless team connections
        </p>

        <div className="h-12 mb-8 animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <p className={`text-lg text-gray-500 dark:text-gray-400 transition-opacity duration-500 ${fade ? 'opacity-100' : 'opacity-0'}`}>
            {texts[currentText]}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-2xl inline-flex items-center max-w-md animate-scale-in" style={{ animationDelay: '0.6s' }}>
          <div className="relative">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <span className="text-gray-500 dark:text-gray-400 font-medium">Type to search employees...</span>
          <div className="ml-4 flex space-x-2">
            <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" style={{ animationDelay: '0.1s' }}></span>
            <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" style={{ animationDelay: '0.2s' }}></span>
            <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" style={{ animationDelay: '0.3s' }}></span>
          </div>
        </div>

        <div className="mt-12 flex justify-center space-x-6 animate-fade-in" style={{ animationDelay: '0.8s' }}>
          {[
            { icon: '👥', label: '500+ Employees', color: 'text-blue-500' },
            { icon: '🏢', label: '10 Departments', color: 'text-indigo-500' },
            { icon: '⚡', label: 'Instant Search', color: 'text-purple-500' }
          ].map((stat, index) => (
            <div key={index} className="flex items-center">
              <span className="text-2xl mr-2">{stat.icon}</span>
              <span className={`font-semibold ${stat.color}`}>{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="mt-12 animate-bounce">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
          100% { transform: translateY(0) rotate(0deg); }
        }
        @keyframes fade-in {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-down {
          0% { opacity: 0; transform: translateY(-30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes scale-in {
          0% { opacity: 0; transform: scale(0.9); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-float {
          animation: float 15s ease-in-out infinite;
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
        .animate-slide-down {
          animation: slide-down 0.8s ease-out forwards;
        }
        .animate-scale-in {
          animation: scale-in 0.6s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Hero;