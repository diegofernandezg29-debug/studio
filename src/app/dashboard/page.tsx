import { getProperties } from './data';
import { DashboardClient } from './dashboard-client';

export default function DashboardPage() {
  // Although this is a client component now, we can still fetch initial data.
  // In a real-world scenario with a database, this fetch might be moved
  // into a useEffect hook inside DashboardClient. For this demo, this is fine.
  const properties = getProperties();

  return <DashboardClient initialProperties={properties} />;
}
