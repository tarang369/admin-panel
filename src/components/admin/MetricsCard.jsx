import { TrendingUp, Clock } from 'lucide-react';

export const MetricsCard = ({ metric }) => {
  const statusConfig = {
    healthy: 'border-emerald-200 bg-emerald-50',
    warning: 'border-amber-200 bg-amber-50',
    critical: 'border-red-200 bg-red-50',
  };

  const valueColor = {
    healthy: 'text-emerald-900',
    warning: 'text-amber-900',
    critical: 'text-red-900',
  };

  return (
    <div className={`border-2 rounded-lg p-6 ${statusConfig[metric.status]} transition-all duration-300`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-slate-600 mb-1">{metric.name}</p>
          <p className={`text-3xl font-bold ${valueColor[metric.status]}`}>
            {metric.value}
            <span className="text-lg ml-1">{metric.unit}</span>
          </p>
        </div>
        <TrendingUp className="w-5 h-5 text-slate-400" />
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-500">
        <Clock className="w-3 h-3" />
        <span>
          Updated {new Date(metric.lastUpdated).toLocaleTimeString()}
        </span>
      </div>
    </div>
  );
};
