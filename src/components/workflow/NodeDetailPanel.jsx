import { X, Clock, FileText, Activity } from 'lucide-react';

export const NodeDetailPanel = ({ node, onClose }) => {
  if (!node) return null;

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-2xl border-l border-slate-200 z-50 flex flex-col">
      <div className="p-6 border-b border-slate-200 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-slate-900">Node Details</h2>
        <button
          onClick={onClose}
          className="p-2 hover:bg-slate-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label="Close panel"
        >
          <X className="w-5 h-5 text-slate-600" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div>
          <label className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2 block">
            Node Name
          </label>
          <p className="text-lg font-medium text-slate-900">{node.name}</p>
        </div>

        <div>
          <label className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2 flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Current State
          </label>
          <div className="flex items-center gap-2">
            <span className={`
              px-3 py-1 rounded-full text-sm font-medium
              ${node.status === 'idle' ? 'bg-slate-100 text-slate-700' : ''}
              ${node.status === 'running' ? 'bg-blue-100 text-blue-700' : ''}
              ${node.status === 'completed' ? 'bg-emerald-100 text-emerald-700' : ''}
              ${node.status === 'failed' ? 'bg-red-100 text-red-700' : ''}
            `}>
              {node.status.charAt(0).toUpperCase() + node.status.slice(1)}
            </span>
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2 flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Last Updated
          </label>
          <p className="text-sm text-slate-700">
            {formatTimestamp(node.lastUpdated)}
          </p>
        </div>

        <div>
          <label className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2 flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Log Message
          </label>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
            <code className="text-sm text-slate-700 font-mono break-words">
              {node.logMessage}
            </code>
          </div>
        </div>

        {node.dependencies.length > 0 && (
          <div>
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2 block">
              Dependencies
            </label>
            <div className="space-y-2">
              {node.dependencies.map((dep) => (
                <div
                  key={dep}
                  className="bg-slate-50 border border-slate-200 rounded px-3 py-2 text-sm text-slate-700"
                >
                  {dep}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
