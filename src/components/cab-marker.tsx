import { Car } from 'lucide-react';

export function CabMarker() {
  return (
    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg border-2 border-primary-foreground/50 transition-transform duration-500 ease-in-out hover:scale-110">
      <Car className="w-6 h-6 text-primary-foreground" />
    </div>
  );
}
