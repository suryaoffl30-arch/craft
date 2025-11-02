export type Company = {
    id: string;
    rank: number;
    name: string;
    logoUrl: string;
    marketCap: string;
    price: string;
    workforce: string;
    country: string;
    category: 'Technology' | 'Finance' | 'Healthcare';
    description: string;
    topRoles: string[];
    requiredSkills: string[];
};
  
export type UserCompanyBookmark = {
    id: string;
    userId: string;
    companyId: string;
};
