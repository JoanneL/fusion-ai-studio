import { Bot, Clock, Share2, Settings, ChevronDown } from "lucide-react";

const menuItems = ["File", "Edit", "View", "Run", "Kernel", "Tabs", "Setting", "Help"];

interface NotebookToolbarProps {
  onRuntime: () => void;
  onShare: () => void;
  onSchedule: () => void;
  onAIBuddy: () => void;
  aiBuddyActive: boolean;
}

const NotebookToolbar = ({ onRuntime, onShare, onSchedule, onAIBuddy, aiBuddyActive }: NotebookToolbarProps) => (
  <div className="bg-notebook-toolbar border-b border-notebook-border shrink-0">
    {/* Menu bar */}
    <div className="flex items-center px-2 py-1 border-b border-notebook-border">
      {menuItems.map((item) => (
        <button
          key={item}
          className="px-3 py-1 text-xs text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded transition-colors"
        >
          {item}
        </button>
      ))}
      <div className="flex-1" />
      {/* Feature buttons */}
      <div className="flex items-center gap-1">
        <button
          onClick={onRuntime}
          className="flex items-center gap-1.5 px-2.5 py-1 text-xs rounded border border-border bg-secondary/50 text-secondary-foreground hover:bg-secondary transition-colors"
        >
          <Settings className="w-3 h-3" />
          Runtime
        </button>
        <button
          onClick={onShare}
          className="flex items-center gap-1.5 px-2.5 py-1 text-xs rounded border border-border bg-secondary/50 text-secondary-foreground hover:bg-secondary transition-colors"
        >
          <Share2 className="w-3 h-3" />
          Share
        </button>
        <button
          onClick={onSchedule}
          className="flex items-center gap-1.5 px-2.5 py-1 text-xs rounded border border-border bg-secondary/50 text-secondary-foreground hover:bg-secondary transition-colors"
        >
          <Clock className="w-3 h-3" />
          Schedule
        </button>
        <button
          onClick={onAIBuddy}
          className={`flex items-center gap-1.5 px-2.5 py-1 text-xs rounded border transition-colors ${
            aiBuddyActive
              ? "border-primary bg-primary/15 text-primary"
              : "border-border bg-secondary/50 text-secondary-foreground hover:bg-secondary"
          }`}
        >
          <Bot className="w-3 h-3" />
          Fusion AIBuddy
        </button>
      </div>
    </div>
  </div>
);

export default NotebookToolbar;
