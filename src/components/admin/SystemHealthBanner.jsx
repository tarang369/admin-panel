import { Activity } from 'lucide-react';

export const SystemHealthBanner = ({ metrics }) => {
  const overallStatus = metrics.some(m => m.status === 'critical')
    ? 'critical'
    : metrics.some(m => m.status === 'warning')
    ? 'warning'
    : 'healthy';

  const statusConfig = {
    healthy: {
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      text: 'text-emerald-900',
      dot: 'bg-emerald-500',
    },
    warning: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      text: 'text-amber-900',
      dot: 'bg-amber-500',
    },
    critical: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-900',
      dot: 'bg-red-500',
    },
  };

  const config = statusConfig[overallStatus];

  return (
    <div className={`${config.bg} border-b ${config.border} px-6 py-3`}>
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <Activity className={`w-5 h-5 ${config.text}`} />
          <span className={`font-medium ${config.text}`}>System Status:</span>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${config.dot} animate-pulse`} />
            <span className={`text-sm font-medium ${config.text} capitalize`}>
              {overallStatus}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          {metrics.map((metric) => (
            <div key={metric.id} className="flex items-center gap-2">
              <span className="text-sm text-slate-600">{metric.name}:</span>
              <span className={`text-sm font-semibold ${config.text}`}>
                {metric.value}{metric.unit}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
