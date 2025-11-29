import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Home, Tv, Server, HardDrive } from 'lucide-react';
import { APP_NAME, TOOLS } from '../constants';
import AiAssistant from './AiAssistant';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const location = useLocation();

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location]);

  // Dark mode toggle
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const navLinks = [
    { name: '首页', path: '/', icon: <Home size={18} /> },
    { name: 'MoviePilot', path: '/tool/moviepilot', icon: <HardDrive size={18} /> },
    { name: 'Emby', path: '/tool/emby', icon: <Tv size={18} /> },
    { name: 'Jellyfin', path: '/tool/jellyfin', icon: <Server size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-dark-bg text-gray-900 dark:text-gray-100 transition-colors duration-200">
      
      {/* Navbar (Mobile & Desktop Header) */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 dark:bg-dark-bg/80 backdrop-blur-md border-b border-gray-200 dark:border-dark-border z-40 flex items-center justify-between px-4 lg:px-8">
        <div className="flex items-center gap-4">
          <button onClick={toggleSidebar} className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md">
            <Menu size={20} />
          </button>
          <div className="font-bold text-xl flex items-center gap-2">
            <span className="bg-gradient-to-r from-primary-600 to-indigo-600 bg-clip-text text-transparent">
              {APP_NAME}
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
           {/* Desktop Nav - Horizontal (Optional, mostly we rely on sidebar for docs feel) */}
           <div className="hidden lg:flex items-center gap-6 mr-6 text-sm font-medium text-gray-600 dark:text-gray-400">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">GitHub</a>
           </div>

           <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </header>

      {/* Sidebar */}
      <aside 
        className={`fixed top-16 left-0 bottom-0 w-64 bg-white dark:bg-dark-bg border-r border-gray-200 dark:border-dark-border z-30 transform transition-transform duration-300 lg:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <nav className="p-4 space-y-1">
          <p className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Menu
          </p>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all
                ${isActive 
                  ? 'bg-primary-50 text-primary-600 dark:bg-primary-500/10 dark:text-primary-400' 
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                }
              `}
            >
              {link.icon}
              {link.name}
            </NavLink>
          ))}
          
          <div className="mt-8 pt-8 border-t border-gray-100 dark:border-dark-border">
            <p className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              快速链接
            </p>
             <a href="https://wiki.movie-pilot.org/" target="_blank" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-500 hover:text-primary-600 dark:hover:text-primary-400">
                MoviePilot Wiki
             </a>
             <a href="https://emby.media/community/" target="_blank" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-500 hover:text-primary-600 dark:hover:text-primary-400">
                Emby Forum
             </a>
          </div>
        </nav>
      </aside>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)} 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-20 lg:hidden"
        />
      )}

      {/* Main Content */}
      <main className="lg:pl-64 pt-16 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {children}
        </div>
      </main>

      <AiAssistant />
    </div>
  );
};

export default Layout;