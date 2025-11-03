import { CareerExplorerClient } from '@/components/dashboard/career-explorer/career-explorer-client';
import { companies } from '@/lib/company-seed-data';
import { roles } from '@/lib/roles-seed-data';
import { industries } from '@/lib/industries-seed-data';

export default function CareerExplorerPage() {
  return <CareerExplorerClient companies={companies} roles={roles} industries={industries} />;
}
