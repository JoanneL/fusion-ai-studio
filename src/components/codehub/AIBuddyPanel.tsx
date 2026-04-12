import { useState } from "react";
import { Bot, X, Minimize2, Send, Maximize2 } from "lucide-react";

interface AIBuddyPanelProps {
  onClose: () => void;
}

type Msg = { role: "user" | "assistant"; content: string };

const AIBuddyPanel = ({ onClose }: AIBuddyPanelProps) => {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "Hi! I'm Fusion AIBuddy. How can I help you with your notebook?" },
  ]);
  const [input, setInput] = useState("");
  const [minimized, setMinimized] = useState(false);

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "I can help you with that! Let me look into it. You can also try checking the documentation or runtime settings for more options." },
      ]);
    }, 800);
  };

  if (minimized) {
    return (
      <div className="fixed bottom-4 right-4 z-40 animate-fade-in">
        <div className="bg-card border border-border rounded-lg shadow-lg w-72">
          <div className="flex items-center gap-2 p-3 border-b border-border">
            <Bot className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground flex-1">AIBuddy</span>
            <button onClick={() => setMinimized(false)} className="text-muted-foreground hover:text-foreground"><Maximize2 className="w-3.5 h-3.5" /></button>
            <button onClick={onClose} className="text-muted-foreground hover:text-foreground"><X className="w-3.5 h-3.5" /></button>
          </div>
          <div className="p-2">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Ask AIBuddy..."
                className="flex-1 px-2 py-1.5 bg-input border border-border rounded text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
              <button onClick={sendMessage} className="px-2 py-1.5 bg-primary text-primary-foreground rounded hover:opacity-90"><Send className="w-3 h-3" /></button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-80 bg-card border-l border-border flex flex-col shrink-0 animate-slide-in-right">
      <div className="flex items-center gap-2 p-3 border-b border-border">
        <Bot className="w-4 h-4 text-primary" />
        <span className="text-sm font-medium text-foreground flex-1">Fusion AIBuddy</span>
        <button onClick={() => setMinimized(true)} className="text-muted-foreground hover:text-foreground"><Minimize2 className="w-3.5 h-3.5" /></button>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground"><X className="w-3.5 h-3.5" /></button>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages.map((msg, i) => (
          <div key={i} className={`animate-fade-in ${msg.role === "user" ? "flex justify-end" : ""}`}>
            <div className={`max-w-[90%] px-3 py-2 rounded-lg text-sm ${
              msg.role === "assistant"
                ? "bg-secondary text-secondary-foreground"
                : "bg-primary/15 text-foreground"
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
      </div>
      <div className="p-3 border-t border-border">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Ask AIBuddy..."
            className="flex-1 px-3 py-2 bg-input border border-border rounded-md text-sm text-foreground outline-none focus:border-primary placeholder:text-muted-foreground"
          />
          <button onClick={sendMessage} className="px-3 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90"><Send className="w-4 h-4" /></button>
        </div>
      </div>
    </div>
  );
};

export default AIBuddyPanel;
