import { BellRing, FileLock2, ScanText } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Snap it once, never miss an expiry again.
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          Upload photos or PDFs of your PUC, driving licence, insurance, or passport. DocVault
          extracts expiry dates locally, encrypts your files at rest, and reminds you before
          anything lapses.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button disabled>Upload Document (Step 3)</Button>
          <Button variant="outline" disabled>
            Sign In (Step 2)
          </Button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-5">
          <ScanText className="mb-3 h-5 w-5 text-primary" aria-hidden="true" />
          <h2 className="font-semibold">Local AI Extraction</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            OCR + Ollama detect document type and expiry dates on your machine.
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-5">
          <FileLock2 className="mb-3 h-5 w-5 text-primary" aria-hidden="true" />
          <h2 className="font-semibold">Encrypted Storage</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Files are encrypted with AES-256-GCM envelope keys in MinIO.
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-5">
          <BellRing className="mb-3 h-5 w-5 text-primary" aria-hidden="true" />
          <h2 className="font-semibold">Timely Reminders</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Alerts via Email, Telegram, and Web Push at 30, 7, 1, and 0 days.
          </p>
        </div>
      </section>
    </div>
  );
}
