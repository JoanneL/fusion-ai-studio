import { useState } from "react";
import { Bot, Send, CheckSquare, Square } from "lucide-react";

const services = [
  "Fusion SageMaker",
  "Fusion EMR",
  "Fusion Bedrock",
  "Fusion OpenAI",
  "Fusion Comprehend",
  "Fusion Transcribe",
];

interface AIBuddyChatProps {
  onComplete: () => void;
}

type Message = {
  role: "assistant" | "user";
  content: string;
  services?: string[];
  showServices?: boolean;
};

const AIBuddyChat = ({ onComplete }: AIBuddyChatProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Welcome to CodeHub. What AI/ML services do you need for your project?",
      showServices: true,
    },
  ]);
  const [selected, setSelected] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [launching, setLaunching] = useState(false);

  const toggleService = (s: string) => {
    if (submitted) return;
    setSelected((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  };

  const handleSubmit = () => {
    if (selected.length === 0 || submitted) return;
    setSubmitted(true);
    setMessages((prev) => [
      ...prev,
      { role: "user", content: selected.join(", "), services: selected },
    ]);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Great, I will install these services for you. Meanwhile I'm launching the code hub with the default runtime setting. You can change the setting after your hub is created.",
        },
      ]);
      setLaunching(true);
      setTimeout(() => onComplete(), 2000);
    }, 800);
  };

  return (
    <div className="flex-1 flex items-center justify-center bg-background">
      <div className="w-full max-w-2xl mx-auto px-6 animate-fade-in">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Bot className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Fusion AIBuddy</h2>
            <p className="text-xs text-muted-foreground">Your AI assistant</p>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          {messages.map((msg, i) => (
            <div key={i} className={`animate-fade-in ${msg.role === "user" ? "flex justify-end" : ""}`}>
              {msg.role === "assistant" ? (
                <div className="bg-card border border-border rounded-lg p-4 max-w-lg">
                  <p className="text-sm text-foreground leading-relaxed">{msg.content}</p>
                  {msg.showServices && (
                    <div className="mt-4 space-y-2">
                      {services.map((s) => {
                        const isSelected = selected.includes(s);
                        return (
                          <button
                            key={s}
                            onClick={() => toggleService(s)}
                            disabled={submitted}
                            className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all border ${
                              isSelected
                                ? "border-primary bg-primary/10 text-foreground"
                                : "border-border bg-secondary/50 text-secondary-foreground hover:border-muted-foreground"
                            } ${submitted ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                          >
                            {isSelected ? (
                              <CheckSquare className="w-4 h-4 text-primary shrink-0" />
                            ) : (
                              <Square className="w-4 h-4 text-muted-foreground shrink-0" />
                            )}
                            {s}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-primary/15 border border-primary/20 rounded-lg px-4 py-2.5 max-w-sm">
                  <p className="text-sm text-foreground">{msg.content}</p>
                </div>
              )}
            </div>
          ))}

          {launching && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground animate-fade-in">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-primary typing-dot" />
                <span className="w-1.5 h-1.5 rounded-full bg-primary typing-dot" />
                <span className="w-1.5 h-1.5 rounded-full bg-primary typing-dot" />
              </div>
              Launching notebook environment...
            </div>
          )}
        </div>

        {!submitted && (
          <button
            onClick={handleSubmit}
            disabled={selected.length === 0}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
              selected.length > 0
                ? "bg-primary text-primary-foreground hover:opacity-90"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            }`}
          >
            <Send className="w-4 h-4" />
            Confirm Selection
          </button>
        )}
      </div>
    </div>
  );
};

export default AIBuddyChat;
