const generateMetrics = () => {
  const cpuValue = Math.random() * 100;
  const latencyValue = Math.random() * 500;
  const jobsValue = Math.floor(Math.random() * 1000);

  return [
    {
      id: 'cpu',
      name: 'CPU Usage',
      value: Math.round(cpuValue),
      unit: '%',
      status: cpuValue > 80 ? 'critical' : cpuValue > 60 ? 'warning' : 'healthy',
      lastUpdated: new Date().toISOString(),
    },
    {
      id: 'latency',
      name: 'API Latency',
      value: Math.round(latencyValue),
      unit: 'ms',
      status: latencyValue > 300 ? 'critical' : latencyValue > 200 ? 'warning' : 'healthy',
      lastUpdated: new Date().toISOString(),
    },
    {
      id: 'jobs',
      name: 'Jobs Processed',
      value: jobsValue,
      unit: 'jobs',
      status: 'healthy',
      lastUpdated: new Date().toISOString(),
    },
  ];
};

export const createMockMetricsService = () => {
  // State stored in closure
  const callbacks = new Set();
  let intervalId = null;

  const startPolling = () => {
    console.log('[Metrics] Started polling');

    intervalId = setInterval(() => {
      const metrics = generateMetrics();
      callbacks.forEach((callback) => {
        callback(metrics);
      });
    }, 3000);

    // Send initial metrics
    callbacks.forEach((callback) => {
      callback(generateMetrics());
    });
  };

  const stopPolling = () => {
    console.log('[Metrics] Stopped polling');
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  };

  const onUpdate = (callback) => {
    callbacks.add(callback);
    return () => {
      callbacks.delete(callback);
    };
  };

  // Return object with methods (same API as the class)
  return {
    startPolling,
    stopPolling,
    onUpdate,
  };
};

// Keep the old class name as an alias for backward compatibility
export const MockMetricsService = createMockMetricsService;