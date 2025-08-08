"use client";

import dynamic from 'next/dynamic';
import { getProperties } from './data'
import { Skeleton } from '@/components/ui/skeleton';

// Dynamically import the DashboardClient with SSR turned off
const DashboardClientWithNoSSR = dynamic(() => import('./dashboard-client').then(mod => mod.DashboardClient), {
  ssr: false,
  loading: () => <Skeleton className="h-screen w-screen" />,
});

export default function DashboardPage() {
  // Although this is a client component now, we can still fetch initial data.
  // In a real-world scenario with a database, this fetch might be moved
  // into a useEffect hook inside DashboardClient. For this demo, this is fine.
  const properties = getProperties();

  return <DashboardClientWithNoSSR initialProperties={properties} />;
}
