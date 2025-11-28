import { useEffect, useState, useCallback } from 'react';
import { useWorkflowStore } from '../../stores/workflowStore';
import { WorkflowNode as WorkflowNodeComponent } from './WorkflowNode';
import { NodeDetailPanel } from './NodeDetailPanel';
import { createMockWebSocket } from '../../services/mockWebSocket';

const MOCK_NODES = [
  {
    id: 'node-1',
    name: 'Validate Input',
    status: 'idle',
    lastUpdated: new Date().toISOString(),
    logMessage: 'Waiting to start validation',
    dependencies: [],
    x: 50,
    y: 50,
  },
  {
    id: 'node-2',
    name: 'Process Data',
    status: 'idle',
    lastUpdated: new Date().toISOString(),
    logMessage: 'Ready to process',
    dependencies: ['node-1'],
    x: 250,
    y: 50,
  },
  {
    id: 'node-3',
    name: 'Transform',
    status: 'idle',
    lastUpdated: new Date().toISOString(),
    logMessage: 'Awaiting input',
    dependencies: ['node-2'],
    x: 450,
    y: 50,
  },
  {
    id: 'node-4',
    name: 'Validate Output',
    status: 'idle',
    lastUpdated: new Date().toISOString(),
    logMessage: 'Output validation pending',
    dependencies: ['node-3'],
    x: 250,
    y: 200,
  },
  {
    id: 'node-5',
    name: 'Export Results',
    status: 'idle',
    lastUpdated: new Date().toISOString(),
    logMessage: 'Ready to export',
    dependencies: ['node-4'],
    x: 450,
    y: 200,
  },
];

export const WorkflowCanvas = () => {
  const { nodes, initializeNodes, updateNode } = useWorkflowStore();
  const [selectedNode, setSelectedNode] = useState(null);
  const [renderTime, setRenderTime] = useState(0);

  useEffect(() => {
    initializeNodes(MOCK_NODES);

    const ws = createMockWebSocket(MOCK_NODES.map(n => n.id));
    ws.connect();

    const unsubscribe = ws.onMessage((data) => {
      const socketLatency = performance.now();
      updateNode(data.nodeId, {
        status: data.status,
        logMessage: data.logMessage,
      });
      console.log(`[Metrics] Socket event latency: ${(performance.now() - socketLatency).toFixed(2)}ms`);
    });

    return () => {
      unsubscribe();
      ws.disconnect();
    };
  }, [initializeNodes, updateNode]);

  useEffect(() => {
    if (selectedNode) {
      const updated = nodes.get(selectedNode.id);
      if (updated) {
        setSelectedNode(updated);
      }
    }
  }, [nodes, selectedNode]);

  useEffect(() => {
    const start = performance.now();
    return () => {
      const time = performance.now() - start;
      setRenderTime(time);
      console.log(`[Metrics] Canvas render time: ${time.toFixed(2)}ms`);
    };
  });

  const handleNodeClick = useCallback((node) => {
    setSelectedNode(node);
  }, []);

  const handleClosePanel = useCallback(() => {
    setSelectedNode(null);
  }, []);

  const nodeArray = Array.from(nodes.values());

  return (
    <div className="relative w-full h-full bg-slate-50">
      <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200">
        <p className="text-xs text-slate-600">
          Render: <span className="font-mono font-medium">{renderTime.toFixed(2)}ms</span>
          {' | '}
          Nodes: <span className="font-medium">{nodes.size}</span>
        </p>
      </div>

      <svg className="absolute inset-0 pointer-events-none" style={{ zIndex: 1 }}>
        {nodeArray.map((node) =>
          node.dependencies.map((depId) => {
            const depNode = nodes.get(depId);
            if (!depNode) return null;

            return (
              <line
                key={`${depId}-${node.id}`}
                x1={depNode.x + 70}
                y1={depNode.y + 40}
                x2={node.x + 70}
                y2={node.y + 40}
                stroke="#cbd5e1"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />
            );
          })
        )}
        <defs>
          <marker
            id="arrowhead"
            markerWidth="10"
            markerHeight="10"
            refX="9"
            refY="3"
            orient="auto"
          >
            <polygon points="0 0, 10 3, 0 6" fill="#cbd5e1" />
          </marker>
        </defs>
      </svg>

      <div className="relative" style={{ zIndex: 2 }}>
        {nodeArray.map((node) => (
          <WorkflowNodeComponent
            key={node.id}
            node={node}
            onClick={handleNodeClick}
          />
        ))}
      </div>

      <NodeDetailPanel node={selectedNode} onClose={handleClosePanel} />
    </div>
  );
};
