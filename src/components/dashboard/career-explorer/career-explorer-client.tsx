'use client';
import { useState, useEffect } from 'react';
import { CompanyList } from './company-list';
import { RoleList } from './role-list';
import { IndustryList } from './industry-list';
import { CompanyDetails } from './company-details';
import { RoleDetails } from './role-details';
import { IndustryDetails } from './industry-details';
import { Button } from '@/components/ui/button';
import { Building, Briefcase, Factory } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

type View = 'companies' | 'roles' | 'industries';

export function CareerExplorerClient({ companies, roles, industries }: { companies: any[], roles: any[], industries: any[] }) {
  const [view, setView] = useState<View>('companies');
  const [selectedCompany, setSelectedCompany] = useState<any | null>(null);
  const [selectedRole, setSelectedRole] = useState<any | null>(null);
  const [selectedIndustry, setSelectedIndustry] = useState<any | null>(null);

  useEffect(() => {
    if (companies?.length > 0) {
      setSelectedCompany(companies[0]);
    }
    if (roles?.length > 0 && !companies?.length) {
      setSelectedRole(roles[0]);
    }
     if (industries?.length > 0 && !companies?.length && !roles?.length) {
      setSelectedIndustry(industries[0]);
    }
  }, [companies, roles, industries]);

  const handleSelectCompany = (company: any) => {
    setView('companies');
    setSelectedCompany(company);
    setSelectedRole(null);
    setSelectedIndustry(null);
  };

  const handleSelectRole = (role: any) => {
    setView('roles');
    setSelectedRole(role);
    setSelectedCompany(null);
    setSelectedIndustry(null);
  };
  
  const handleSelectIndustry = (industry: any) => {
    setView('industries');
    setSelectedIndustry(industry);
    setSelectedCompany(null);
    setSelectedRole(null);
  };

  const handleViewChange = (newView: View) => {
    setView(newView);
    setSelectedCompany(null);
    setSelectedRole(null);
    setSelectedIndustry(null);
    if (newView === 'companies' && companies?.length > 0) {
      setSelectedCompany(companies[0]);
    } else if (newView === 'roles' && roles?.length > 0) {
      setSelectedRole(roles[0]);
    } else if (newView === 'industries' && industries?.length > 0) {
      setSelectedIndustry(industries[0]);
    }
  }


  const renderSecondColumn = () => {
    switch (view) {
      case 'companies':
        return <CompanyList companies={companies} onSelectCompany={handleSelectCompany} selectedCompany={selectedCompany} />;
      case 'roles':
        return <RoleList roles={roles} onSelectRole={handleSelectRole} selectedRole={selectedRole} />;
      case 'industries':
          return <IndustryList industries={industries} onSelectIndustry={handleSelectIndustry} selectedIndustry={selectedIndustry} />;
      default:
        return null;
    }
  };

  const renderThirdColumn = () => {
    if (selectedCompany) {
      return <CompanyDetails company={selectedCompany} roles={roles} />;
    }
    if (selectedRole) {
      return <RoleDetails role={selectedRole} companies={companies} />;
    }
    if (selectedIndustry) {
      return <IndustryDetails industry={selectedIndustry} companies={companies} />;
    }
    return <div className="flex items-center justify-center h-full text-muted-foreground">Select an item to see details</div>;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-[calc(100vh-12rem)]">
      <div className="md:col-span-2 bg-card border rounded-lg p-2 flex flex-col gap-2">
        <Button variant={view === 'companies' ? 'secondary' : 'ghost'} onClick={() => handleViewChange('companies')} className="justify-start gap-2">
          <Building className="h-4 w-4" /> Companies
        </Button>
        <Button variant={view === 'roles' ? 'secondary' : 'ghost'} onClick={() => handleViewChange('roles')} className="justify-start gap-2">
          <Briefcase className="h-4 w-4" /> Roles
        </Button>
        <Button variant={view === 'industries' ? 'secondary' : 'ghost'} onClick={() => handleViewChange('industries')} className="justify-start gap-2">
          <Factory className="h-4 w-4" /> Industries
        </Button>
      </div>
      <div className="md:col-span-3 bg-card border rounded-lg">
        <ScrollArea className="h-full">
         {renderSecondColumn()}
        </ScrollArea>
      </div>
      <div className="md:col-span-7 bg-card border rounded-lg">
        <ScrollArea className="h-full">
          {renderThirdColumn()}
        </ScrollArea>
      </div>
    </div>
  );
}
