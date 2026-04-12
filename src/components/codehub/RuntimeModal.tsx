import { useState } from "react";
import { X, Cpu, MemoryStick, Zap, HardDrive } from "lucide-react";

const instances = {
  "General Purpose": [
    { name: "ml.t3.medium", provider: "AWS", cpu: "2 vCPU", ram: "4 GB" },
    { name: "ml.m5.xlarge", provider: "AWS", cpu: "4 vCPU", ram: "16 GB" },
    { name: "n1-standard-4", provider: "GCP", cpu: "4 vCPU", ram: "15 GB" },
  ],
  "Compute Optimized": [
    { name: "ml.c5.2xlarge", provider: "AWS", cpu: "8 vCPU", ram: "16 GB" },
    { name: "c2-standard-8", provider: "GCP", cpu: "8 vCPU", ram: "32 GB" },
  ],
  "Memory Optimized": [
    { name: "ml.r5.2xlarge", provider: "AWS", cpu: "8 vCPU", ram: "64 GB" },
    { name: "n1-highmem-8", provider: "GCP", cpu: "8 vCPU", ram: "52 GB" },
  ],
  "Accelerated Compute (GPU)": [
    { name: "ml.g4dn.xlarge", provider: "AWS", cpu: "4 vCPU", ram: "16 GB", gpu: "T4" },
    { name: "ml.p3.2xlarge", provider: "AWS", cpu: "8 vCPU", ram: "61 GB", gpu: "V100" },
    { name: "a2-highgpu-1g", provider: "GCP", cpu: "12 vCPU", ram: "85 GB", gpu: "A100" },
  ],
};

const fusionImages = [
  "Fusion - Python 3.10-3.14 - Basic ML",
  "Fusion - Python 3.10-3.14 - Data Prep",
  "Fusion - Python 3.10-3.14 - Deep Learning",
  "Fusion - Python 3.10-3.14 - Fine Tuning",
];

interface RuntimeModalProps {
  onClose: () => void;
}

const RuntimeModal = ({ onClose }: RuntimeModalProps) => {
  const [selectedInstance, setSelectedInstance] = useState("ml.t3.medium");
  const [imageTab, setImageTab] = useState<"fusion" | "custom">("fusion");
  const [selectedImage, setSelectedImage] = useState(fusionImages[0]);
  const [storage, setStorage] = useState("100");
  const [idleShutdown, setIdleShutdown] = useState("1440");
  const [postLaunchScript, setPostLaunchScript] = useState("#!/bin/bash\n# Add your custom setup here\npip install -r requirements.txt");

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-card border border-border rounded-lg w-full max-w-2xl max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-base font-semibold text-foreground">Runtime Configuration</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button>
        </div>

        <div className="p-4 space-y-6">
          {/* Instances */}
          <section>
            <h3 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2"><Cpu className="w-4 h-4 text-primary" /> Instances</h3>
            {Object.entries(instances).map(([category, items]) => (
              <div key={category} className="mb-3">
                <p className="text-xs text-muted-foreground mb-1.5 font-medium">{category}</p>
                <div className="space-y-1">
                  {items.map((inst) => (
                    <label
                      key={inst.name}
                      className={`flex items-center gap-3 px-3 py-2 rounded-md border cursor-pointer transition-colors text-sm ${
                        selectedInstance === inst.name
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-muted-foreground/30"
                      }`}
                    >
                      <input type="radio" name="instance" checked={selectedInstance === inst.name} onChange={() => setSelectedInstance(inst.name)} className="accent-[hsl(var(--primary))]" />
                      <span className="font-mono text-xs text-foreground flex-1">{inst.name}</span>
                      <span className="text-xs text-muted-foreground">{inst.provider}</span>
                      <span className="text-xs text-muted-foreground">{inst.cpu}</span>
                      <span className="text-xs text-muted-foreground">{inst.ram}</span>
                      {"gpu" in inst && <span className="text-xs text-primary font-medium">{inst.gpu}</span>}
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </section>

          {/* Images */}
          <section>
            <h3 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2"><HardDrive className="w-4 h-4 text-primary" /> Images</h3>
            <div className="flex gap-1 mb-3">
              <button onClick={() => setImageTab("fusion")} className={`px-3 py-1 text-xs rounded ${imageTab === "fusion" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>Fusion Image</button>
              <button onClick={() => setImageTab("custom")} className={`px-3 py-1 text-xs rounded ${imageTab === "custom" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>Custom Image</button>
            </div>
            {imageTab === "fusion" ? (
              <div className="space-y-1">
                {fusionImages.map((img) => (
                  <label key={img} className={`flex items-center gap-3 px-3 py-2 rounded-md border cursor-pointer transition-colors text-sm ${selectedImage === img ? "border-primary bg-primary/5" : "border-border hover:border-muted-foreground/30"}`}>
                    <input type="radio" name="image" checked={selectedImage === img} onChange={() => setSelectedImage(img)} className="accent-[hsl(var(--primary))]" />
                    <span className="text-sm text-foreground">{img}</span>
                  </label>
                ))}
              </div>
            ) : (
              <div className="border border-border rounded-md p-3">
                <input type="text" placeholder="Enter custom image URI..." className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground" />
              </div>
            )}
          </section>

          {/* Storage & Idle */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Storage (GB)</label>
              <input type="number" min={50} max={2048} value={storage} onChange={(e) => setStorage(e.target.value)} className="w-full px-3 py-2 bg-input border border-border rounded-md text-sm text-foreground outline-none focus:border-primary" />
              <p className="text-[10px] text-muted-foreground mt-1">50 - 2048 GB</p>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Idle Shutdown (min)</label>
              <input type="number" min={60} max={4320} value={idleShutdown} onChange={(e) => setIdleShutdown(e.target.value)} className="w-full px-3 py-2 bg-input border border-border rounded-md text-sm text-foreground outline-none focus:border-primary" />
              <p className="text-[10px] text-muted-foreground mt-1">60 - 4320 minutes</p>
            </div>
          </div>

          {/* Post-launch scripts */}
          <section>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Post-launch Scripts</label>
            <textarea
              value={postLaunchScript}
              onChange={(e) => setPostLaunchScript(e.target.value)}
              rows={5}
              className="w-full px-3 py-2 bg-input border border-border rounded-md text-sm font-mono text-foreground outline-none focus:border-primary resize-none"
            />
            <p className="text-[10px] text-muted-foreground mt-1">Script will be saved on notebook storage</p>
          </section>
        </div>

        <div className="flex justify-end gap-2 p-4 border-t border-border">
          <button onClick={onClose} className="px-4 py-2 text-sm rounded-md border border-border text-muted-foreground hover:text-foreground transition-colors">Cancel</button>
          <button onClick={onClose} className="px-4 py-2 text-sm rounded-md bg-primary text-primary-foreground hover:opacity-90 transition-colors">Apply</button>
        </div>
      </div>
    </div>
  );
};

export default RuntimeModal;
