import { useState } from 'react';
import { Lock } from 'lucide-react';

export const LoginScreen = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState('viewer');

  const handleLogin = () => {
    const user = {
      id: Math.random().toString(36).substring(7),
      name: `${selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)} User`,
      role: selectedRole,
    };
    onLogin(user);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-slate-900 p-3 rounded-lg">
            <Lock className="w-8 h-8 text-white" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-center text-slate-900 mb-2">
          Admin Console
        </h1>
        <p className="text-center text-slate-600 mb-8">
          Select a role to simulate login
        </p>

        <div className="space-y-3 mb-6">
          {['admin', 'analyst', 'viewer'].map((role) => (
            <button
              key={role}
              onClick={() => setSelectedRole(role)}
              className={`
                w-full p-4 rounded-lg border-2 text-left transition-all
                ${
                  selectedRole === role
                    ? 'border-slate-900 bg-slate-50'
                    : 'border-slate-200 hover:border-slate-300'
                }
              `}
            >
              <div className="font-medium text-slate-900 capitalize mb-1">
                {role}
              </div>
              <div className="text-sm text-slate-600">
                {role === 'admin' && 'Full access to all features'}
                {role === 'analyst' && 'View and edit permissions'}
                {role === 'viewer' && 'Read-only access'}
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={handleLogin}
          className="w-full bg-slate-900 text-white py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors"
        >
          Sign In
        </button>
      </div>
    </div>
  );
};
