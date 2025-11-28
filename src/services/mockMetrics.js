export class MockMetricsService {
  constructor() {
    this.callbacks = new Set();
    this.intervalId = null;
  }

  startPolling() {
    console.log('[Metrics] Started polling');

    this.intervalId = setInterval(() => {
      const metrics = this.generateMetrics();

      this.callbacks.forEach((callback) => {
        callback(metrics);
      });
    }, 3000);

    this.callbacks.forEach((callback) => {
      callback(this.generateMetrics());
    });
  }

  stopPolling() {
    console.log('[Metrics] Stopped polling');
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  onUpdate(callback) {
    this.callbacks.add(callback);
    return () => {
      this.callbacks.delete(callback);
    };
  }

  generateMetrics() {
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
  }
}
