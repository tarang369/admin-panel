import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { WorkflowCanvas } from './components/workflow/WorkflowCanvas';
import { LoginScreen } from './components/admin/LoginScreen';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { useAdminStore } from './stores/adminStore';

function App() {
  const [activeView, setActiveView] = useState('workflow');
  const { user, setUser } = useAdminStore();

  const showAdminLogin = activeView === 'admin' && !user;

  return (
    <div className="min-h-screen bg-slate-50">
      {!showAdminLogin && (
        <Navigation activeView={activeView} onViewChange={setActiveView} />
      )}

      {activeView === 'workflow' && (
        <div className="h-[calc(100vh-57px)]">
          <WorkflowCanvas />
        </div>
      )}

      {activeView === 'admin' && (
        <>
          {user ? (
            <AdminDashboard />
          ) : (
            <LoginScreen onLogin={setUser} />
          )}
        </>
      )}
    </div>
  );
}

export default App;
