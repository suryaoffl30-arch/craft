import Welcome from '@/components/dashboard/welcome';
import CompanyRankings from '@/components/dashboard/company-rankings';
import SkillAnalyzer from '@/components/dashboard/skill-analyzer';
import Roadmap from '@/components/dashboard/roadmap';
import CareerExplorer from '@/components/dashboard/career-explorer';
import ProgressDashboard from '@/components/dashboard/progress-dashboard';

export default function DashboardPage() {
  return (
    <div className="grid gap-6 lg:gap-8">
      <Welcome />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <SkillAnalyzer />
          <Roadmap />
        </div>
        <div className="space-y-6">
          <ProgressDashboard />
          <CareerExplorer />
        </div>
      </div>
      <CompanyRankings />
    </div>
  );
}
