import Image from "next/image";
import { ReactNode } from "react";
import "./globals.css";
import { Toaster } from 'react-hot-toast';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="h-dvh overflow-hidden">
        <div className="flex h-full w-full flex-col overflow-hidden bg-artefact-bg">
          <div className="h-14 w-full shrink-0 bg-artefact-pink pb-1">
            <div className='w-full h-full bg-artefact-blue flex items-center justify-center '>
              <Image
                src="/artefact-white-logo.png"
                alt="Artefact"
                width={160}
                height={32}
                className="h-8 w-auto"
              />
            </div>
          </div>
          <main className="min-h-0 w-full flex-1">
            {children}
          </main>
        </div>
        <Toaster />
      </body>
    </html>
  );
}