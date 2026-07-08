import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Flame, Award, Sun, Moon, Sparkles, Menu, Cpu, 
  Terminal, Home, MessageSquare, Compass
} from 'lucide-react';

interface NavbarProps {
  onToggleSidebar: (tab?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar }) => {
  const { 
    theme, setTheme, xp, level, streak, activeTab, setActiveTab, user 
  } = useApp();

  const cycleTheme = () => {
    if (theme === 'dark') setTheme('amoled');
    else if (theme === 'amoled') setTheme('light');
    else setTheme('dark');
  };

  const getThemeIcon = () => {
    switch (theme) {
      case 'light': return <Sun size={18} style={{ color: 'var(--warning)' }} />;
      case 'amoled': return <Sparkles size={18} style={{ color: '#c084fc' }} />;
      default: return <Moon size={18} style={{ color: 'var(--primary)' }} />;
    }
  };

  const nextLevelXP = 1000;
  const currentXPInLevel = xp % 1000;
  const progressPercent = (currentXPInLevel / nextLevelXP) * 100;

  const navLinks = [
    { id: 'home', label: 'Home', icon: <Home size={16} /> },
    { id: 'ai', label: 'AI Tutor', icon: <MessageSquare size={16} /> },
    { id: 'labs', label: 'AR Labs', icon: <Cpu size={16} /> },
    { id: 'projects', label: 'Projects', icon: <Terminal size={16} /> },
    { id: 'career', label: 'Career GPS', icon: <Compass size={16} /> }
  ];

  return (
    <>
      {/* Top Header Bar */}
      <header style={{
        height: 'var(--header-height)',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 1.5rem',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        width: '100%'
      }} className="glass">
        
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }} onClick={() => setActiveTab('home')}>
          <div style={{
            background: 'var(--primary-gradient)',
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            fontWeight: 'bold',
            boxShadow: '0 4px 10px var(--primary-glow)'
          }}>
            Ω
          </div>
          <div>
            <h1 style={{ fontSize: '1.1rem', fontWeight: 'bold', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              Engineering OS
            </h1>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', marginTop: '-2px', fontWeight: '600', letterSpacing: '0.05em' }}>
              SUPER APP v1.0
            </span>
          </div>
        </div>

        {/* Desktop Tab Selector */}
        <nav style={{
          display: 'none',
          alignItems: 'center',
          gap: '0.4rem',
          background: 'rgba(0,0,0,0.15)',
          padding: '0.3rem',
          borderRadius: '10px',
          border: '1px solid var(--border-color)'
        }} className="desktop-only">
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => setActiveTab(link.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.5rem 0.9rem',
                fontSize: '0.85rem',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                background: activeTab === link.id ? 'var(--primary-gradient)' : 'transparent',
                color: activeTab === link.id ? '#ffffff' : 'var(--text-secondary)',
                fontWeight: '500',
                transition: 'var(--transition-fast)'
              }}
            >
              {link.icon}
              {link.label}
            </button>
          ))}
          {/* Secondary view tabs in dropdown or separate buttons */}
          <button
            onClick={() => setActiveTab('campus')}
            style={{
              padding: '0.5rem 0.9rem',
              fontSize: '0.85rem',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              background: activeTab === 'campus' ? 'var(--primary-gradient)' : 'transparent',
              color: activeTab === 'campus' ? '#ffffff' : 'var(--text-secondary)',
              fontWeight: '500'
            }}
          >
            Campus Life
          </button>
          <button
            onClick={() => setActiveTab('admin')}
            style={{
              padding: '0.5rem 0.9rem',
              fontSize: '0.85rem',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              background: activeTab === 'admin' ? 'var(--primary-gradient)' : 'transparent',
              color: activeTab === 'admin' ? '#ffffff' : 'var(--text-secondary)',
              fontWeight: '500'
            }}
          >
            System Panel
          </button>
        </nav>

        {/* Gamification Stats + Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          
          {/* Streak indicator */}
          <div 
            onClick={() => onToggleSidebar('calendar')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              background: 'rgba(245, 158, 11, 0.08)',
              border: '1px solid rgba(245, 158, 11, 0.25)',
              padding: '0.35rem 0.7rem',
              borderRadius: '20px',
              cursor: 'pointer'
            }}
            title="Daily Study Streak"
          >
            <Flame size={16} fill="var(--warning)" style={{ color: 'var(--warning)' }} />
            <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--warning)' }}>{streak}d</span>
          </div>

          {/* XP Progress indicator */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: '2px',
            width: '120px'
          }} className="desktop-only">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', fontWeight: '700' }}>
              <Award size={14} style={{ color: 'var(--primary)' }} />
              <span>LVL {level}</span>
              <span style={{ color: 'var(--text-muted)', fontWeight: 'normal', fontSize: '0.7rem' }}>({xp} XP)</span>
            </div>
            <div style={{
              width: '100%',
              height: '5px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '3px',
              overflow: 'hidden'
            }}>
              <div style={{
                height: '100%',
                width: `${progressPercent}%`,
                background: 'var(--primary-gradient)',
                borderRadius: '3px',
                transition: 'width 0.4s ease'
              }}></div>
            </div>
          </div>

          {/* Theme Cycler */}
          <button 
            onClick={cycleTheme}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'var(--transition-fast)'
            }}
          >
            {getThemeIcon()}
          </button>

          {/* User Profile Avatar Trigger */}
          <div 
            onClick={() => onToggleSidebar('profile')}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'var(--primary-gradient)',
              color: '#ffffff',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: '0.9rem',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            {user.name.split(' ').map(n => n[0]).join('')}
          </div>

          {/* Side Drawer Toggle button */}
          <button 
            onClick={() => onToggleSidebar('settings')}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <Menu size={18} />
          </button>

        </div>
      </header>

      {/* CSS Rules specifically for desktop and mobile styling in app */}
      <style>{`
        .desktop-only {
          display: none !important;
        }
        @media (min-width: 768px) {
          .desktop-only {
            display: flex !important;
          }
        }
        
        /* Mobile Navigation Bottom bar */
        .mobile-nav {
          position: fixed;
          bottom: 0;
          left: 0;
          width: 100vw;
          height: 60px;
          background: var(--bg-secondary);
          border-top: 1px solid var(--border-color);
          z-index: 99;
          display: flex;
          align-items: center;
          justify-content: space-around;
          padding: 0 0.5rem;
          backdrop-filter: var(--glass-blur);
          -webkit-backdrop-filter: var(--glass-blur);
        }
        @media (min-width: 768px) {
          .mobile-nav {
            display: none !important;
          }
        }
      `}</style>

      {/* Mobile Navigation Bar */}
      <div className="mobile-nav">
        {navLinks.map(link => (
          <button
            key={link.id}
            onClick={() => setActiveTab(link.id)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '2px',
              background: 'transparent',
              border: 'none',
              color: activeTab === link.id ? 'var(--primary)' : 'var(--text-secondary)',
              fontSize: '0.65rem',
              cursor: 'pointer',
              flex: 1,
              height: '100%',
              transition: 'var(--transition-fast)'
            }}
          >
            <span style={{ transform: activeTab === link.id ? 'scale(1.15)' : 'none', display: 'block', transition: '0.2s' }}>
              {link.icon}
            </span>
            <span style={{ fontWeight: activeTab === link.id ? 'bold' : 'normal' }}>
              {link.label}
            </span>
          </button>
        ))}
        {/* Simple extra tab for Campus/Settings on Mobile */}
        <button
          onClick={() => setActiveTab('campus')}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2px',
            background: 'transparent',
            border: 'none',
            color: activeTab === 'campus' ? 'var(--primary)' : 'var(--text-secondary)',
            fontSize: '0.65rem',
            cursor: 'pointer',
            flex: 1,
            height: '100%'
          }}
        >
          <Compass size={16} />
          <span>Campus</span>
        </button>
      </div>
    </>
  );
};
