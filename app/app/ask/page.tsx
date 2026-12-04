import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { InteractivePreview } from "@/components/demo/interactive-preview";
import { Button } from "@/components/ui/button";

export default function PrototypeAskPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 lg:px-8">
          <Button asChild variant="ghost" size="sm" className="rounded-[10px]">
            <Link href="/">
              <ArrowLeft data-icon="inline-start" strokeWidth={1.5} />
              <span>Back to landing page</span>
            </Link>
          </Button>
        </div>
        <InteractivePreview />
      </main>
      <Footer />
    </div>
  );
}
