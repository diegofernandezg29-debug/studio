import { getProperties } from './data';
import { DashboardClient } from './dashboard-client';

export const dynamic = 'force-dynamic';

export default function DashboardPage() {
  const properties = getProperties();

  return <DashboardClient initialProperties={properties} />;
}
