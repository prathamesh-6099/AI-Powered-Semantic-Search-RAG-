import { Header } from '@/components/Header';
import { SearchClient } from '@/components/search/SearchClient';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <SearchClient />
      </main>
    </div>
  );
}
