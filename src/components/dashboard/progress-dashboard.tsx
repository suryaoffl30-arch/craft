'use client'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Pie,
  PieChart,
  Cell,
} from 'recharts';

const skillsData = [
  { week: 'W1', skills: 2 },
  { week: 'W2', skills: 3 },
  { week: 'W3', skills: 1 },
  { week: 'W4', skills: 4 },
];

const readinessData = [
    { name: 'Completed', value: 70 },
    { name: 'Remaining', value: 30 },
];

const COLORS = ['hsl(var(--primary))', 'hsl(var(--muted))'];

export default function ProgressDashboard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Progress Dashboard</CardTitle>
        <CardDescription>Your learning and growth analytics.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col items-center">
            <h4 className="font-semibold text-sm mb-2">Readiness Score</h4>
            <div className="w-full h-40 relative">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                    <Pie
                        data={readinessData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={70}
                        fill="#8884d8"
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                    >
                        {readinessData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-primary">70%</span>
                </div>
            </div>
        </div>

        <div>
          <h4 className="font-semibold text-sm mb-2 text-center">Skills Completed per Week</h4>
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={skillsData}>
              <XAxis dataKey="week" tickLine={false} axisLine={false} fontSize={12} />
              <YAxis tickLine={false} axisLine={false} fontSize={12} />
              <Tooltip
                cursor={{ fill: 'hsl(var(--muted))' }}
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  borderColor: 'hsl(var(--border))',
                }}
              />
              <Bar dataKey="skills" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div>
          <h4 className="font-semibold text-sm mb-2">Achievements</h4>
          <div className="flex gap-2 justify-center">
            <Badge className="bg-yellow-700 text-white">Bronze</Badge>
            <Badge className="bg-gray-400 text-white">Silver</Badge>
            <Badge className="opacity-30">Gold</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
