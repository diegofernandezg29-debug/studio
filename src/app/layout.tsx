import type {Metadata} from 'next';
import { APIProvider } from '@vis.gl/react-google-maps';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Tasador CPCISJ',
  description: 'Property valuation tool for CPCISJ',
};

// IMPORTANT: Replace with your actual Google Maps API key.
// In a real application, this should be stored in environment variables.
const GOOGLE_MAPS_API_KEY = "";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet" />
      </head>
      <body className={cn("font-body antialiased", "min-h-screen bg-background font-sans")}>
        <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
          {children}
        </APIProvider>
        <Toaster />
      </body>
    </html>
  );
}
