import { GitBranch, Shield } from 'lucide-react';

export const Navigation = ({ activeView, onViewChange }) => {
  return (
    <nav className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-1">
          <button
            onClick={() => onViewChange('workflow')}
            className={`
              flex items-center gap-2 px-4 py-4 border-b-2 transition-colors
              ${
                activeView === 'workflow'
                  ? 'border-slate-900 text-slate-900 font-medium'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }
            `}
          >
            <GitBranch className="w-5 h-5" />
            Workflow Studio
          </button>

          <button
            onClick={() => onViewChange('admin')}
            className={`
              flex items-center gap-2 px-4 py-4 border-b-2 transition-colors
              ${
                activeView === 'admin'
                  ? 'border-slate-900 text-slate-900 font-medium'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }
            `}
          >
            <Shield className="w-5 h-5" />
            Admin Console
          </button>
        </div>
      </div>
    </nav>
  );
};
