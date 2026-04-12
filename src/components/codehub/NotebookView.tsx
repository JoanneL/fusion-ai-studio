import { useState } from "react";
import {
  FolderOpen,
  Terminal,
  List,
  GitBranch,
  HardDrive,
  Code2,
  Briefcase,
  Server,
  AppWindow,
  Puzzle,
  Play,
  Plus,
  ChevronDown,
  CircleDot,
} from "lucide-react";
import NotebookToolbar from "./NotebookToolbar";
import RuntimeModal from "./RuntimeModal";
import ShareModal from "./ShareModal";
import ScheduleModal from "./ScheduleModal";
import AIBuddyPanel from "./AIBuddyPanel";

const leftNavItems = [
  { icon: FolderOpen, label: "File Browser" },
  { icon: Terminal, label: "Terminals & Kernels" },
  { icon: List, label: "Table of Contents" },
  { icon: GitBranch, label: "Source Control" },
];

const rightNavItems = [
  { icon: HardDrive, label: "Filesystem" },
  { icon: Code2, label: "VSCode" },
  { icon: Briefcase, label: "Jobs" },
  { icon: Server, label: "Compute" },
  { icon: AppWindow, label: "App Viewer" },
  { icon: Puzzle, label: "Plugins" },
];

interface Cell {
  id: number;
  type: "code" | "markdown";
  content: string;
  output?: string;
}

const NotebookView = () => {
  const [activeLeftNav, setActiveLeftNav] = useState<string | null>("File Browser");
  const [activeRightNav, setActiveRightNav] = useState<string | null>(null);
  const [showRuntime, setShowRuntime] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showSchedule, setShowSchedule] = useState(false);
  const [showAIBuddy, setShowAIBuddy] = useState(false);
  const [activeCell, setActiveCell] = useState(0);
  const [cells, setCells] = useState<Cell[]>([
    { id: 0, type: "code", content: "# Welcome to Fusion AI Studio\nimport fusion_sdk as fusion\n\n# Initialize your workspace\nclient = fusion.Client()\nprint('Fusion AI Studio initialized!')", output: "Fusion AI Studio initialized!" },
    { id: 1, type: "code", content: "# Load your data\ndf = client.load_dataset('sample_data')\ndf.head()" },
    { id: 2, type: "markdown", content: "## Next Steps\n- Configure your runtime settings\n- Install additional packages\n- Connect to data sources" },
  ]);

  const addCell = () => {
    const newId = Math.max(...cells.map(c => c.id)) + 1;
    setCells([...cells, { id: newId, type: "code", content: "" }]);
  };

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden animate-fade-in">
      {/* Top toolbar */}
      <NotebookToolbar
        onRuntime={() => setShowRuntime(true)}
        onShare={() => setShowShare(true)}
        onSchedule={() => setShowSchedule(true)}
        onAIBuddy={() => setShowAIBuddy(!showAIBuddy)}
        aiBuddyActive={showAIBuddy}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Left navigation */}
        <div className="w-12 bg-notebook-bg border-r border-notebook-border flex flex-col items-center py-2 gap-1 shrink-0">
          {leftNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeLeftNav === item.label;
            return (
              <button
                key={item.label}
                onClick={() => setActiveLeftNav(isActive ? null : item.label)}
                className={`w-9 h-9 flex items-center justify-center rounded-md transition-colors ${
                  isActive
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
                title={item.label}
              >
                <Icon className="w-4 h-4" />
              </button>
            );
          })}
        </div>

        {/* Left panel */}
        {activeLeftNav && (
          <div className="w-56 bg-notebook-bg border-r border-notebook-border shrink-0 overflow-y-auto">
            <div className="p-3 border-b border-notebook-border">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {activeLeftNav}
              </h3>
            </div>
            <div className="p-2">
              {activeLeftNav === "File Browser" && (
                <div className="space-y-0.5 text-sm">
                  {["notebook.ipynb", "data_prep.py", "model_train.py", "requirements.txt", "config.yaml"].map((f) => (
                    <div key={f} className="px-2 py-1.5 rounded text-secondary-foreground hover:bg-muted/50 cursor-pointer flex items-center gap-2">
                      <CircleDot className="w-3 h-3 text-muted-foreground" />
                      {f}
                    </div>
                  ))}
                </div>
              )}
              {activeLeftNav !== "File Browser" && (
                <p className="text-xs text-muted-foreground px-2 py-4">No items</p>
              )}
            </div>
          </div>
        )}

        {/* Notebook area */}
        <div className="flex-1 overflow-y-auto bg-background">
          <div className="max-w-4xl mx-auto py-6 px-4">
            {cells.map((cell, idx) => (
              <div
                key={cell.id}
                onClick={() => setActiveCell(idx)}
                className={`group mb-3 border rounded-md transition-all ${
                  activeCell === idx
                    ? "border-primary/40 border-l-2 border-l-primary"
                    : "border-notebook-border hover:border-muted-foreground/30"
                }`}
              >
                <div className="flex items-center gap-2 px-3 py-1.5 bg-notebook-cell rounded-t-md border-b border-notebook-border">
                  <span className="text-[10px] text-muted-foreground font-mono">
                    {cell.type === "code" ? `In [${cell.output ? idx + 1 : " "}]:` : "Markdown"}
                  </span>
                  <div className="flex-1" />
                  {cell.type === "code" && (
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-primary">
                      <Play className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <div className="p-3 bg-notebook-cell/50">
                  {cell.type === "code" ? (
                    <pre className="text-sm font-mono text-foreground whitespace-pre-wrap leading-relaxed">
                      {cell.content}
                    </pre>
                  ) : (
                    <div className="text-sm text-secondary-foreground prose-sm">
                      {cell.content.split("\n").map((line, i) => (
                        <p key={i} className={line.startsWith("##") ? "font-semibold text-foreground mb-1" : "text-muted-foreground"}>
                          {line.replace(/^#+\s*/, "").replace(/^-\s*/, "• ")}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
                {cell.output && (
                  <div className="px-3 py-2 border-t border-notebook-border bg-notebook-bg">
                    <span className="text-[10px] text-muted-foreground font-mono">Out [{idx + 1}]:</span>
                    <pre className="text-sm font-mono text-success mt-1">{cell.output}</pre>
                  </div>
                )}
              </div>
            ))}

            <button
              onClick={addCell}
              className="w-full py-2 border border-dashed border-notebook-border rounded-md text-muted-foreground hover:text-foreground hover:border-muted-foreground transition-colors flex items-center justify-center gap-2 text-sm"
            >
              <Plus className="w-4 h-4" />
              Add Cell
            </button>
          </div>
        </div>

        {/* AI Buddy panel */}
        {showAIBuddy && (
          <AIBuddyPanel onClose={() => setShowAIBuddy(false)} />
        )}

        {/* Right navigation */}
        <div className="w-12 bg-notebook-bg border-l border-notebook-border flex flex-col items-center py-2 gap-1 shrink-0">
          {rightNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeRightNav === item.label;
            return (
              <button
                key={item.label}
                onClick={() => setActiveRightNav(isActive ? null : item.label)}
                className={`w-9 h-9 flex items-center justify-center rounded-md transition-colors ${
                  isActive
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
                title={item.label}
              >
                <Icon className="w-4 h-4" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Modals */}
      {showRuntime && <RuntimeModal onClose={() => setShowRuntime(false)} />}
      {showShare && <ShareModal onClose={() => setShowShare(false)} />}
      {showSchedule && <ScheduleModal onClose={() => setShowSchedule(false)} />}
    </div>
  );
};

export default NotebookView;
