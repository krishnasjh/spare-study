import Image from "next/image";
import { placeholderImages } from "@/lib/placeholder-images";

export function SplashScreen() {
  const logo = placeholderImages['logo'];
  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-gradient-to-br from-primary to-accent">
      <div className="text-center text-primary-foreground animate-in fade-in zoom-in duration-500">
        {logo && (
            <Image
              src={logo.imageUrl}
              alt={logo.description}
              data-ai-hint={logo.imageHint}
              width={180}
              height={180}
              className="mx-auto rounded-full"
              priority
            />
        )}
        <h1 className="mt-4 text-4xl font-bold futuristic-font">SpareSpark</h1>
        <p className="text-lg opacity-80">Spare Study made by ... 🇮🇳...</p>
      </div>
    </div>
  );
}
