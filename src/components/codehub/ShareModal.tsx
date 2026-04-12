import { useState } from "react";
import { X, UserPlus } from "lucide-react";

interface ShareModalProps {
  onClose: () => void;
}

const ShareModal = ({ onClose }: ShareModalProps) => {
  const [email, setEmail] = useState("");
  const [permission, setPermission] = useState<"view" | "edit">("view");
  const [shared, setShared] = useState<{ email: string; perm: string }[]>([]);

  const handleShare = () => {
    if (!email) return;
    setShared([...shared, { email, perm: permission }]);
    setEmail("");
  };

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-card border border-border rounded-lg w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-base font-semibold text-foreground">Share Notebook</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button>
        </div>
        <div className="p-4 space-y-4">
          <p className="text-xs text-muted-foreground">Shared notebooks will be copied to the project File System (EFS) accessible by all hub members.</p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter member email..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-3 py-2 bg-input border border-border rounded-md text-sm text-foreground outline-none focus:border-primary placeholder:text-muted-foreground"
            />
            <select
              value={permission}
              onChange={(e) => setPermission(e.target.value as "view" | "edit")}
              className="px-3 py-2 bg-input border border-border rounded-md text-sm text-foreground outline-none"
            >
              <option value="view">View</option>
              <option value="edit">Edit</option>
            </select>
            <button onClick={handleShare} className="px-3 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-colors">
              <UserPlus className="w-4 h-4" />
            </button>
          </div>
          {shared.length > 0 && (
            <div className="space-y-1">
              {shared.map((s, i) => (
                <div key={i} className="flex items-center justify-between px-3 py-2 bg-secondary/50 rounded-md text-sm">
                  <span className="text-foreground">{s.email}</span>
                  <span className="text-xs text-muted-foreground capitalize">{s.perm}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="flex justify-end p-4 border-t border-border">
          <button onClick={onClose} className="px-4 py-2 text-sm rounded-md bg-primary text-primary-foreground hover:opacity-90">Done</button>
        </div>
      </div>
    </div>
  );
};

export default ShareModal;
