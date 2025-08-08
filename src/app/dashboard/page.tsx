import { DashboardClient } from './dashboard-client'
import { getProperties } from './data'

export const dynamic = 'force-dynamic';

export default function DashboardPage() {
  const properties = getProperties();

  return <DashboardClient initialProperties={properties} />;
}
