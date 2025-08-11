import { getProperties } from './data';
import { getInmobiliarias } from './inmobiliarias/data';
import { DashboardClient } from './dashboard-client';

export const dynamic = 'force-dynamic';

export default function DashboardPage() {
  const properties = getProperties();
  const inmobiliarias = getInmobiliarias();
  return <DashboardClient initialProperties={properties} initialInmobiliarias={inmobiliarias} />;
}
