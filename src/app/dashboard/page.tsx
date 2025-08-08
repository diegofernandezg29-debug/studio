import { getProperties } from './data';
import { DashboardClient } from './dashboard-client';

export default function DashboardPage() {
  const properties = getProperties();

  return <DashboardClient initialProperties={properties} />;
}
