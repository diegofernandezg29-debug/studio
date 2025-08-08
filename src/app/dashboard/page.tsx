import { getProperties } from './data'
import { Skeleton } from '@/components/ui/skeleton';
import dynamic from 'next/dynamic';

export const dynamic = 'force-dynamic';

const DashboardClient = dynamic(() => import('./dashboard-client').then(mod => mod.DashboardClient), {
  ssr: false,
  loading: () => <div className="w-full h-screen"><Skeleton className="h-full w-full" /></div>
});


export default function DashboardPage() {
  const properties = getProperties();

  return <DashboardClient initialProperties={properties} />;
}
