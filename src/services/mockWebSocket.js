const STATUSES = ['running', 'completed', 'failed'];
const MESSAGES = [
  'Processing validation step',
  'Executing node successfully',
  'Validation failed: timeout exceeded',
  'Completed with warnings',
  'Node executed in 234ms',
];

export const createMockWebSocket = (nodeIds) => {
  // State stored in closure
  const callbacks = new Set();
  let intervalId = null;

  const startSimulation = () => {
    let currentIndex = 0;

    intervalId = setInterval(() => {
      const nodeId = nodeIds[currentIndex % nodeIds.length];
      const status = STATUSES[Math.floor(Math.random() * STATUSES.length)];
      const logMessage = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];

      const latencyStart = performance.now();

      callbacks.forEach((callback) => {
        callback({ nodeId, status, logMessage });
      });

      const latency = performance.now() - latencyStart;
      console.log(`[WebSocket] Event processed in ${latency.toFixed(2)}ms`);

      currentIndex++;
    }, 2000);
  };

  const connect = () => {
    console.log('[WebSocket] Connected');
    startSimulation();
  };

  const disconnect = () => {
    console.log('[WebSocket] Disconnected');
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  };

  const onMessage = (callback) => {
    callbacks.add(callback);
    return () => {
      callbacks.delete(callback);
    };
  };

  // Return object with methods (same API as the class)
  return {
    connect,
    disconnect,
    onMessage,
  };
};

// Keep the old class name as an alias for backward compatibility
export const MockWebSocket = createMockWebSocket;