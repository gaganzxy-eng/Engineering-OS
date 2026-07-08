import { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { LoginView } from './views/LoginView';
import { DashboardView } from './views/DashboardView';
import { AITutorView } from './views/AITutorView';
import { LabAssistantView } from './views/LabAssistantView';
import { ProjectsView } from './views/ProjectsView';
import { CareerView } from './views/CareerView';
import { CampusView } from './views/CampusView';
import { AdminView } from './views/AdminView';

function AppContent() {
  const { activeTab, isAuthenticated } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarTab, setSidebarTab] = useState('profile');

  const handleToggleSidebar = (tab?: string) => {
    if (tab) {
      setSidebarTab(tab);
      setSidebarOpen(true);
    } else {
      setSidebarOpen(prev => !prev);
    }
  };

  const renderActiveView = () => {
    switch (activeTab) {
      case 'ai':
        return <AITutorView />;
      case 'labs':
        return <LabAssistantView />;
      case 'projects':
        return <ProjectsView />;
      case 'career':
        return <CareerView />;
      case 'campus':
        return <CampusView />;
      case 'admin':
        return <AdminView />;
      case 'home':
      default:
        return <DashboardView />;
    }
  };

  // Auth Gate
  if (!isAuthenticated) {
    return <LoginView />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      {/* Top Navbar */}
      <Navbar onToggleSidebar={handleToggleSidebar} />
      
      {/* Main Layout Area */}
      <div className="app-container">
        <main className="main-content">
          {renderActiveView()}
        </main>
        
        {/* Collapsible Sidebar Drawer overlay */}
        <Sidebar 
          isOpen={sidebarOpen} 
          onClose={() => setSidebarOpen(false)} 
          initialTab={sidebarTab} 
        />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
