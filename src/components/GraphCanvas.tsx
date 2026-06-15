import { useEffect } from "react";
import {
  Background,
  BackgroundVariant,
  Controls,
  ReactFlow,
  useEdgesState,
  Edge,
  Node,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

import { useAppStore } from "../store/appStore";
import { useGraph } from "../hooks/useApps";

export default function GraphCanvas() {
  const selectedAppId = useAppStore(
    (state) => state.selectedAppId
  );

  const selectedNodeId = useAppStore(
    (state) => state.selectedNodeId
  );

  const setSelectedNodeId = useAppStore(
    (state) => state.setSelectedNodeId
  );

  const nodes = useAppStore(
    (state) => state.nodes
  );

  const setNodes = useAppStore(
    (state) => state.setNodes
  );

  const { data, isLoading } =
    useGraph(selectedAppId);

  const [edges, setEdges, onEdgesChange] =
    useEdgesState<Edge>([]);

  useEffect(() => {
    if (!data) return;

    setNodes(data.nodes);
    setEdges(data.edges);
  }, [data, setNodes, setEdges]);

  useEffect(() => {
    const handleDelete = (
      event: KeyboardEvent
    ) => {
      if (
        event.key !== "Delete" &&
        event.key !== "Backspace"
      ) {
        return;
      }

      if (!selectedNodeId) return;

      setNodes(
        nodes.filter(
          (node) =>
            node.id !== selectedNodeId
        )
      );

      setEdges((prev) =>
        prev.filter(
          (edge) =>
            edge.source !==
              selectedNodeId &&
            edge.target !==
              selectedNodeId
        )
      );

      setSelectedNodeId(null);
    };

    window.addEventListener(
      "keydown",
      handleDelete
    );

    return () =>
      window.removeEventListener(
        "keydown",
        handleDelete
      );
  }, [
    selectedNodeId,
    nodes,
    setNodes,
    setEdges,
    setSelectedNodeId,
  ]);

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        Loading Graph...
      </div>
    );
  }

  return (
    <div className="flex-1">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={() => {}}
        onEdgesChange={onEdgesChange}
        onNodeClick={(
          _,
          node: Node
        ) => {
          setSelectedNodeId(node.id);
        }}
        fitView
      >
        <Controls />

        <Background
          variant={BackgroundVariant.Dots}
          gap={18}
          size={1}
        />
      </ReactFlow>
    </div>
  );
}