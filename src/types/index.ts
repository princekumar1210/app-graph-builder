import { Edge, Node } from "@xyflow/react";

export type NodeStatus =
  | "Healthy"
  | "Degraded"
  | "Down";

export type ServiceNodeData = {
  label: string;
  status: NodeStatus;
  value: number;
  description?: string;
};

export type GraphResponse = {
  nodes: Node<ServiceNodeData>[];
  edges: Edge[];
};