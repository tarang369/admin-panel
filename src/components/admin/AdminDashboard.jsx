import { useEffect } from 'react';
import { useAdminStore } from '../../stores/adminStore';
import { usePermissions } from '../../hooks/usePermissions';
import { SystemHealthBanner } from './SystemHealthBanner';
import { MetricsCard } from './MetricsCard';
import { createMockMetricsService } from '../../services/mockMetrics';
import { LogOut, Plus, Edit, Trash2, Eye } from 'lucide-react';

export const AdminDashboard = () => {
  const { user, metrics, setUser, updateMetrics } = useAdminStore();
  const permissions = usePermissions();

  useEffect(() => {
    const metricsService = createMockMetricsService();
    metricsService.startPolling();

    const unsubscribe = metricsService.onUpdate((newMetrics) => {
      updateMetrics(newMetrics);
    });

    return () => {
      unsubscribe();
      metricsService.stopPolling();
    };
  }, [updateMetrics]);

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50">
      <SystemHealthBanner metrics={metrics} />

      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Admin Console</h1>
              <p className="text-sm text-slate-600 mt-1">
                Logged in as <span className="font-medium">{user.name}</span>
                {' · '}
                <span className="capitalize">{user.role}</span>
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">System Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {metrics.map((metric) => (
              <MetricsCard key={metric.id} metric={metric} />
            ))}
          </div>
        </section>

        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900">Workflows</h2>
            {permissions.create && (
              <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors">
                <Plus className="w-4 h-4" />
                Create Workflow
              </button>
            )}
          </div>

          <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-6 py-3 text-xs font-medium text-slate-600 uppercase tracking-wide">
                    Name
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-slate-600 uppercase tracking-wide">
                    Status
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-slate-600 uppercase tracking-wide">
                    Last Run
                  </th>
                  {(permissions.view || permissions.edit || permissions.delete) && (
                    <th className="text-right px-6 py-3 text-xs font-medium text-slate-600 uppercase tracking-wide">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {[1, 2, 3].map((i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-slate-900">
                      Validation Pipeline {i}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 text-xs font-medium rounded-full bg-emerald-100 text-emerald-700">
                        Active
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {new Date().toLocaleDateString()}
                    </td>
                    {(permissions.view || permissions.edit || permissions.delete) && (
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          {permissions.view && (
                            <button className="p-2 text-slate-600 hover:bg-slate-100 rounded transition-colors">
                              <Eye className="w-4 h-4" />
                            </button>
                          )}
                          {permissions.edit && (
                            <button className="p-2 text-slate-600 hover:bg-slate-100 rounded transition-colors">
                              <Edit className="w-4 h-4" />
                            </button>
                          )}
                          {permissions.delete && (
                            <button className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Permissions Summary</h2>
          <div className="bg-white rounded-lg border border-slate-200 p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(permissions).map(([key, value]) => (
                <div key={key} className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${value ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                  <span className="text-sm text-slate-700 capitalize">{key}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
