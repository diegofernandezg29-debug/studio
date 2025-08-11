import { getProperties } from './data';
import { getInmobiliarias } from './inmobiliarias/data';
import { DashboardClient } from './dashboard-client';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const properties = await getProperties();
  const inmobiliarias = await getInmobiliarias();
  return <DashboardClient initialProperties={properties} initialInmobiliarias={inmobiliarias} />;
}
