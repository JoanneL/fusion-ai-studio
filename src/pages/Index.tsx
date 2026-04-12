import { useState } from "react";
import AppSidebar from "@/components/AppSidebar";
import CodeHub from "@/components/codehub/CodeHub";
import PlaceholderTab from "@/components/PlaceholderTab";

const tabLabels: Record<string, string> = {
  jobs: "Jobs",
  experiments: "Experiments",
  workflows: "Workflows",
  deployments: "Deployments",
  compute: "Compute",
  agents: "Agents",
  admin: "Admin Center",
};

const Index = () => {
  const [activeTab, setActiveTab] = useState("codehub");

  return (
    <div className="flex h-screen overflow-hidden">
      <AppSidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1 flex overflow-hidden">
        {activeTab === "codehub" ? (
          <CodeHub />
        ) : (
          <PlaceholderTab name={tabLabels[activeTab] || activeTab} />
        )}
      </main>
    </div>
  );
};

export default Index;
