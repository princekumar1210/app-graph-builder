import { useApps } from "../hooks/useApps";
import { useAppStore } from "../store/appStore";

import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

import {
  Sheet,
  SheetContent,
} from "@/components/ui/sheet";

function PanelContent() {
  const { data, isLoading, error } =
    useApps();

  const selectedNodeId = useAppStore(
    (state) => state.selectedNodeId
  );

  const selectedAppId = useAppStore(
    (state) => state.selectedAppId
  );

  const activeInspectorTab = useAppStore(
    (state) => state.activeInspectorTab
  );

  const setActiveInspectorTab =
    useAppStore(
      (state) =>
        state.setActiveInspectorTab
    );

  const setSelectedAppId =
    useAppStore(
      (state) => state.setSelectedAppId
    );

  const nodes = useAppStore(
    (state) => state.nodes
  );

  const updateNode = useAppStore(
    (state) => state.updateNode
  );

  const selectedNode =
    nodes.find(
      (node) =>
        node.id === selectedNodeId
    );

  return (
    <div className="p-4 overflow-auto h-full">
      <h2 className="font-semibold mb-4">
        Apps
      </h2>

      {isLoading && (
        <p>Loading apps...</p>
      )}

      {error && (
        <p className="text-red-500">
          Failed to load apps
        </p>
      )}

      {data?.map((app) => (
        <button
          key={app.id}
          onClick={() =>
            setSelectedAppId(app.id)
          }
          className={`w-full border rounded p-2 mb-2 ${
            selectedAppId === app.id
              ? "bg-black text-white"
              : ""
          }`}
        >
          {app.name}
        </button>
      ))}

      <div className="mt-8">
        <h2 className="font-semibold mb-4">
          Service Node
        </h2>

        {!selectedNodeId ? (
          <>
            <p>Select a node</p>

            <p className="text-sm text-gray-500">
              App: {selectedAppId}
            </p>
          </>
        ) : (
          <>
            <Badge className="mb-4">
              {selectedNode?.data?.status}
            </Badge>

            <Tabs
              value={activeInspectorTab}
              onValueChange={(value) =>
                setActiveInspectorTab(
                  value
                )
              }
            >
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="config">
                  Config
                </TabsTrigger>

                <TabsTrigger value="runtime">
                  Runtime
                </TabsTrigger>
              </TabsList>

              <TabsContent value="config">
                <div className="space-y-4 mt-4">
                  <Input
                    value={
                      selectedNode?.data
                        ?.label || ""
                    }
                    onChange={(e) =>
                      updateNode(
                        selectedNodeId,
                        {
                          label:
                            e.target
                              .value,
                        }
                      )
                    }
                  />

                  <Textarea
                    placeholder="Description"
                    value={
                      selectedNode?.data
                        ?.description ||
                      ""
                    }
                    onChange={(e) =>
                      updateNode(
                        selectedNodeId,
                        {
                          description:
                            e.target
                              .value,
                        }
                      )
                    }
                  />

                  <Slider
                    value={[
                      selectedNode?.data
                        ?.value || 0,
                    ]}
                    max={100}
                    step={1}
                    onValueChange={(
                      values
                    ) =>
                      updateNode(
                        selectedNodeId,
                        {
                          value:
                            values[0],
                        }
                      )
                    }
                  />

                  <Input
                    type="number"
                    value={
                      selectedNode?.data
                        ?.value || 0
                    }
                    onChange={(e) =>
                      updateNode(
                        selectedNodeId,
                        {
                          value:
                            Number(
                              e.target
                                .value
                            ),
                        }
                      )
                    }
                  />
                </div>
              </TabsContent>

              <TabsContent value="runtime">
                <div className="mt-4 space-y-2 text-sm">
                  <p>
                    Node ID:{" "}
                    {selectedNode?.id}
                  </p>

                  <p>
                    Status:{" "}
                    {
                      selectedNode?.data
                        ?.status
                    }
                  </p>

                  <p>
                    Current Value:{" "}
                    {
                      selectedNode?.data
                        ?.value
                    }
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </>
        )}
      </div>
    </div>
  );
}

export default function RightPanel() {
  const isMobilePanelOpen =
    useAppStore(
      (state) =>
        state.isMobilePanelOpen
    );

  const setMobilePanelOpen =
    useAppStore(
      (state) =>
        state.setMobilePanelOpen
    );

  return (
    <>
      <aside className="hidden md:block w-80 border-l">
        <PanelContent />
      </aside>

      <Sheet
        open={isMobilePanelOpen}
        onOpenChange={
          setMobilePanelOpen
        }
      >
        <SheetContent side="right">
          <PanelContent />
        </SheetContent>
      </Sheet>
    </>
  );
}