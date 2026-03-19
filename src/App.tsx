import React from "react";
import { AppShell } from "./components/layout/AppShell";
import { LiveMetricsPanel } from "./components/LiveMetricsPanel";
import { RequestLogPanel } from "./components/RequestLogPanel";
import { SessionTokenPanel } from "./components/SessionTokenPanel";

function App() {
  return (
    <AppShell>
      <div className="lg:col-span-12">
        <SessionTokenPanel />
      </div>
      <div className="lg:col-span-7">
        <LiveMetricsPanel />
      </div>
      <div className="lg:col-span-5">
        <RequestLogPanel />
      </div>
    </AppShell>
  );
}

export default App;
