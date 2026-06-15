import TopBar from "./components/TopBar";
import LeftRail from "./components/LeftRail";
import RightPanel from "./components/RightPanel";
import GraphCanvas from "./components/GraphCanvas";

function App() {
  return (
    <div className="h-screen flex flex-col">
      <TopBar />

      <div className="flex flex-1 overflow-hidden">
        <LeftRail />

        <GraphCanvas />

        <RightPanel />
      </div>
    </div>
  );
}

export default App;