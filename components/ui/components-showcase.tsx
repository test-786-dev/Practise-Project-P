import React from 'react';
import Switch from './sky-toggle';
import GlassNavigation from './glass-navigation';

export default function ComponentsShowcase() {
  const [isDark, setIsDark] = React.useState(false);
  const [activeNav, setActiveNav] = React.useState('home');

  const navItems = [
    { id: 'home', name: 'Home', href: '#home' },
    { id: 'about', name: 'About', href: '#about' },
    { id: 'contact', name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="p-8 space-y-8 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">
          UI Components Showcase
        </h1>
        
        {/* Sky Toggle Component */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl mb-8">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-white">
            Sky Toggle Component
          </h2>
          <div className="flex justify-center">
            <Switch 
              isDark={isDark} 
              onChange={() => setIsDark(!isDark)} 
            />
          </div>
          <p className="text-center mt-4 text-gray-600 dark:text-gray-300">
            Current theme: {isDark ? 'Dark' : 'Light'}
          </p>
        </div>

        {/* Glass Navigation Component */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-white">
            Glass Navigation Component
          </h2>
          <div className="flex justify-center mb-6">
            <GlassNavigation
              items={navItems}
              activeItem={activeNav}
              onItemChange={setActiveNav}
            />
          </div>
          <p className="text-center text-gray-600 dark:text-gray-300">
            Active navigation: {activeNav}
          </p>
        </div>
      </div>
    </div>
  );
}
