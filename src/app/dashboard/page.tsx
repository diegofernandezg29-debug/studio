import { getProperties } from './data'
import { DashboardClient } from './dashboard-client';
import { Skeleton } from '@/components/ui/skeleton';
import dynamic from 'next/dynamic';

export const dynamic = 'force-dynamic';

const DashboardClientWithNoSSR = dynamic(() => import('./dashboard-client').then(mod => mod.DashboardClient), {
  ssr: false,
  loading: () => (
    <div className="flex h-screen w-screen items-center justify-center">
      <Skeleton className="h-full w-full" />
    </div>
  ),
});


export default function DashboardPage() {
  const properties = getProperties();

  return <DashboardClientWithNoSSR initialProperties={properties} />;
}
