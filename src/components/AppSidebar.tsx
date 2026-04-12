import { useState } from "react";
import {
  Code2,
  Briefcase,
  FlaskConical,
  GitBranch,
  Rocket,
  Server,
  Bot,
  ShieldCheck,
  Zap,
} from "lucide-react";

const menuItems = [
  { id: "codehub", label: "Code Hub", icon: Code2 },
  { id: "jobs", label: "Jobs", icon: Briefcase },
  { id: "experiments", label: "Experiments", icon: FlaskConical },
  { id: "workflows", label: "Workflows", icon: GitBranch },
  { id: "deployments", label: "Deployments", icon: Rocket },
  { id: "compute", label: "Compute", icon: Server },
  { id: "agents", label: "Agents", icon: Bot },
  { id: "admin", label: "Admin Center", icon: ShieldCheck },
];

interface AppSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const AppSidebar = ({ activeTab, onTabChange }: AppSidebarProps) => {
  return (
    <div className="w-56 bg-sidebar border-r border-sidebar-border flex flex-col h-screen shrink-0">
      <div className="p-4 border-b border-sidebar-border flex items-center gap-2">
        <Zap className="w-6 h-6 text-primary" />
        <span className="font-semibold text-sidebar-accent-foreground text-sm tracking-wide">
          Fusion AI Studio
        </span>
      </div>
      <nav className="flex-1 py-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground border-l-2 border-primary"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground border-l-2 border-transparent"
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </button>
          );
        })}
      </nav>
      <div className="p-3 border-t border-sidebar-border text-xs text-muted-foreground">
        v1.0.0 — Nextgen AI Platform
      </div>
    </div>
  );
};

export default AppSidebar;
