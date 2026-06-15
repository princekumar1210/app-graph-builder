import { create } from "zustand";
import { Node } from "@xyflow/react";

interface AppStore {
  selectedAppId: string;
  selectedNodeId: string | null;

  activeInspectorTab: string;

  isMobilePanelOpen: boolean;

  nodes: Node[];

  setSelectedAppId: (id: string) => void;
  setSelectedNodeId: (id: string | null) => void;
  setActiveInspectorTab: (tab: string) => void;
  setMobilePanelOpen: (open: boolean) => void;

  setNodes: (nodes: Node[]) => void;

  updateNode: (
    nodeId: string,
    updates: {
      label?: string;
      value?: number;
      description?: string;
    }
  ) => void;
}

export const useAppStore =
  create<AppStore>((set) => ({
    selectedAppId: "payments",

    selectedNodeId: null,

    activeInspectorTab: "config",

    isMobilePanelOpen: false,

    nodes: [],

    setSelectedAppId: (id) =>
      set({
        selectedAppId: id,
        selectedNodeId: null,
      }),

    setSelectedNodeId: (id) =>
      set({ selectedNodeId: id }),

    setActiveInspectorTab: (tab) =>
      set({
        activeInspectorTab: tab,
      }),

    setMobilePanelOpen: (open) =>
      set({
        isMobilePanelOpen: open,
      }),

    setNodes: (nodes) =>
      set({ nodes }),

    updateNode: (
      nodeId,
      updates
    ) =>
      set((state) => ({
        nodes: state.nodes.map(
          (node) =>
            node.id === nodeId
              ? {
                  ...node,
                  data: {
                    ...node.data,
                    ...updates,
                  },
                }
              : node
        ),
      })),
  }));