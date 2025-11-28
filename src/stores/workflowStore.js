import { create } from 'zustand';

export const useWorkflowStore = create((set) => ({
  nodes: new Map(),

  updateNode: (id, updates) => {
    set((state) => {
      const newNodes = new Map(state.nodes);
      const existingNode = newNodes.get(id);

      if (existingNode) {
        newNodes.set(id, {
          ...existingNode,
          ...updates,
          lastUpdated: new Date().toISOString(),
        });
      }

      return { nodes: newNodes };
    });
  },

  initializeNodes: (nodes) => {
    set({
      nodes: new Map(nodes.map((node) => [node.id, node])),
    });
  },
}));
