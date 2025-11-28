import { memo } from 'react';
import { CheckCircle, AlertCircle, Loader, Circle } from 'lucide-react';

const statusConfig = {
  idle: {
    color: 'bg-slate-100 border-slate-300 text-slate-700',
    icon: Circle,
    iconColor: 'text-slate-400',
  },
  running: {
    color: 'bg-blue-50 border-blue-400 text-blue-900',
    icon: Loader,
    iconColor: 'text-blue-500',
  },
  completed: {
    color: 'bg-emerald-50 border-emerald-400 text-emerald-900',
    icon: CheckCircle,
    iconColor: 'text-emerald-500',
  },
  failed: {
    color: 'bg-red-50 border-red-400 text-red-900',
    icon: AlertCircle,
    iconColor: 'text-red-500',
  },
};

export const WorkflowNode = memo(({ node, onClick }) => {
  const config = statusConfig[node.status];
  const Icon = config.icon;

  return (
    <button
      onClick={() => onClick(node)}
      className={`
        absolute rounded-lg border-2 p-4 min-w-[140px]
        transition-all duration-300 ease-in-out
        transform hover:scale-105 hover:shadow-lg
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
        ${config.color}
      `}
      style={{
        left: `${node.x}px`,
        top: `${node.y}px`,
      }}
      aria-label={`${node.name} - ${node.status}`}
    >
      <div className="flex items-center gap-2">
        <Icon
          className={`w-5 h-5 ${config.iconColor} ${
            node.status === 'running' ? 'animate-spin' : ''
          }`}
        />
        <span className="font-medium text-sm">{node.name}</span>
      </div>
    </button>
  );
});

WorkflowNode.displayName = 'WorkflowNode';
