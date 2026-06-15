import { Menu } from "lucide-react";

import { useAppStore } from "../store/appStore";

export default function TopBar() {
  const setMobilePanelOpen =
    useAppStore(
      (state) =>
        state.setMobilePanelOpen
    );

  return (
    <header className="h-14 border-b flex items-center justify-between px-4">
      <div className="flex items-center gap-3">
        <button
          className="md:hidden"
          onClick={() =>
            setMobilePanelOpen(true)
          }
        >
          <Menu size={22} />
        </button>

        <h1 className="font-semibold">
          App Graph Builder
        </h1>
      </div>

      <div className="flex gap-2">
        <button className="border px-3 py-1 rounded">
          Fit View
        </button>

        <button className="border px-3 py-1 rounded">
          Settings
        </button>
      </div>
    </header>
  );
}