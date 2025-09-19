import Link from 'next/link';
import { Car } from 'lucide-react';
import { Button } from './ui/button';

export default function Header() {
  return (
    <header className="p-4 flex justify-between items-center border-b shrink-0">
      <Link href="/" className="flex items-center gap-2" aria-label="Home">
        <div className="p-2 bg-primary rounded-md">
           <Car className="h-6 w-6 text-primary-foreground" />
        </div>
        <h1 className="text-xl font-bold tracking-tight">Last Cab</h1>
      </Link>
      <Button asChild variant="outline">
        <Link href="/driver/login">Driver Portal</Link>
      </Button>
    </header>
  );
}
