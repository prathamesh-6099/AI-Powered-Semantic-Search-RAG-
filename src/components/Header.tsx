import { FileText, Upload } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="flex items-center justify-between p-4 md:p-6 border-b border-border/50">
      <Link href="/" className="flex items-center gap-2" aria-label="Home">
        <FileText className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold text-foreground font-headline">
          Context Navigator
        </h1>
      </Link>
      <Link href="/admin" legacyBehavior passHref>
        <Button variant="outline" asChild>
          <a>
            <Upload className="mr-2 h-4 w-4" />
            Admin
          </a>
        </Button>
      </Link>
    </header>
  );
}
