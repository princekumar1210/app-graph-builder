import { Home, Database, Settings } from "lucide-react";

export default function LeftRail() {
  return (
    <aside className="w-16 border-r flex flex-col items-center gap-6 py-4">
      <Home size={20} />
      <Database size={20} />
      <Settings size={20} />
    </aside>
  );
}