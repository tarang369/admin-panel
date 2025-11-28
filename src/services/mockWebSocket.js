export class MockWebSocket {
  constructor(nodeIds) {
    this.callbacks = new Set();
    this.intervalId = null;
    this.nodeIds = nodeIds;
  }

  connect() {
    console.log('[WebSocket] Connected');
    this.startSimulation();
  }

  disconnect() {
    console.log('[WebSocket] Disconnected');
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  onMessage(callback) {
    this.callbacks.add(callback);
    return () => {
      this.callbacks.delete(callback);
    };
  }

  startSimulation() {
    const statuses = ['running', 'completed', 'failed'];
    const messages = [
      'Processing validation step',
      'Executing node successfully',
      'Validation failed: timeout exceeded',
      'Completed with warnings',
      'Node executed in 234ms',
    ];

    let currentIndex = 0;

    this.intervalId = setInterval(() => {
      const nodeId = this.nodeIds[currentIndex % this.nodeIds.length];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const logMessage = messages[Math.floor(Math.random() * messages.length)];

      const latencyStart = performance.now();

      this.callbacks.forEach((callback) => {
        callback({ nodeId, status, logMessage });
      });

      const latency = performance.now() - latencyStart;
      console.log(`[WebSocket] Event processed in ${latency.toFixed(2)}ms`);

      currentIndex++;
    }, 2000);
  }
}
