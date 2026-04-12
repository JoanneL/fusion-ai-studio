import { Construction } from "lucide-react";

const PlaceholderTab = ({ name }: { name: string }) => (
  <div className="flex-1 flex items-center justify-center">
    <div className="text-center text-muted-foreground animate-fade-in">
      <Construction className="w-12 h-12 mx-auto mb-4 opacity-40" />
      <h2 className="text-lg font-medium mb-1">{name}</h2>
      <p className="text-sm opacity-60">Coming soon</p>
    </div>
  </div>
);

export default PlaceholderTab;
