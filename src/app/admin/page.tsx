import { Header } from '@/components/Header';
import { UploadForm } from '@/components/admin/UploadForm';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function AdminPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8">
        <Card className="w-full max-w-2xl shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl font-bold font-headline text-foreground">Data Ingestion</CardTitle>
            <CardDescription className="pt-2">
              Paste your text document below. The content will be chunked by paragraphs, embedded, and stored in the vector database for searching.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <UploadForm />
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
