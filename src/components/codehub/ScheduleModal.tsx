import { useState } from "react";
import { X, Clock } from "lucide-react";

interface ScheduleModalProps {
  onClose: () => void;
}

const cadences = [
  { label: "Every hour", value: "hourly" },
  { label: "Every 6 hours", value: "6h" },
  { label: "Daily", value: "daily" },
  { label: "Weekly", value: "weekly" },
  { label: "Monthly", value: "monthly" },
  { label: "Custom cron", value: "cron" },
];

const ScheduleModal = ({ onClose }: ScheduleModalProps) => {
  const [selected, setSelected] = useState("daily");
  const [cron, setCron] = useState("0 0 * * *");

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-card border border-border rounded-lg w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-base font-semibold text-foreground flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /> Schedule Notebook</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button>
        </div>
        <div className="p-4 space-y-2">
          {cadences.map((c) => (
            <label key={c.value} className={`flex items-center gap-3 px-3 py-2.5 rounded-md border cursor-pointer transition-colors ${selected === c.value ? "border-primary bg-primary/5" : "border-border hover:border-muted-foreground/30"}`}>
              <input type="radio" name="cadence" checked={selected === c.value} onChange={() => setSelected(c.value)} className="accent-[hsl(var(--primary))]" />
              <span className="text-sm text-foreground">{c.label}</span>
            </label>
          ))}
          {selected === "cron" && (
            <input
              value={cron}
              onChange={(e) => setCron(e.target.value)}
              placeholder="Cron expression..."
              className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-md text-sm font-mono text-foreground outline-none focus:border-primary"
            />
          )}
        </div>
        <div className="flex justify-end gap-2 p-4 border-t border-border">
          <button onClick={onClose} className="px-4 py-2 text-sm rounded-md border border-border text-muted-foreground hover:text-foreground">Cancel</button>
          <button onClick={onClose} className="px-4 py-2 text-sm rounded-md bg-primary text-primary-foreground hover:opacity-90">Save Schedule</button>
        </div>
      </div>
    </div>
  );
};

export default ScheduleModal;
