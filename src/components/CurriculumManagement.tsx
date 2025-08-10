import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppContext } from '@/contexts/AppContext';
import { Users, BookOpen, TrendingUp, Calendar, Plus, Edit, Trash2 } from 'lucide-react';

const CurriculumManagement: React.FC = () => {
  const { language } = useAppContext();
  const [selectedModule, setSelectedModule] = useState<string | null>(null);

  const translations = {
    en: {
      management: 'Curriculum Management',
      overview: 'Overview',
      content: 'Content Updates',
      modules: 'Specialized Modules',
      analytics: 'Analytics',
      addModule: 'Add Module',
      editModule: 'Edit Module',
      deleteModule: 'Delete Module',
      lastUpdate: 'Last Updated',
      status: 'Status',
      active: 'Active',
      pending: 'Pending',
      draft: 'Draft'
    },
    ha: {
      management: 'Gudanar da Manhaja',
      overview: 'Bayyani',
      content: 'Sabunta Abun Ciki',
      modules: 'Sassan Musamman',
      analytics: 'Bincike',
      addModule: 'Ƙara Sashe',
      editModule: 'Gyara Sashe',
      deleteModule: 'Share Sashe',
      lastUpdate: 'Sabuntawa na Ƙarshe',
      status: 'Matsayi',
      active: 'Mai Aiki',
      pending: 'Jiran Amincewa',
      draft: 'Daftari'
    },
    kr: {
      management: 'Gudanar da Manhaja',
      overview: 'Bayyani',
      content: 'Sabunta Abun Ciki',
      modules: 'Sassan Musamman',
      analytics: 'Bincike',
      addModule: 'Ƙara Sashe',
      editModule: 'Gyara Sashe',
      deleteModule: 'Share Sashe',
      lastUpdate: 'Sabuntawa na Ƙarshe',
      status: 'Matsayi',
      active: 'Mai Aiki',
      pending: 'Jiran Amincewa',
      draft: 'Daftari'
    }
  };

  const t = translations[language];

  const managementStats = [
    { label: 'Total Students', value: '1,247', icon: Users, color: 'text-blue-600' },
    { label: 'Active Modules', value: '12', icon: BookOpen, color: 'text-green-600' },
    { label: 'Completion Rate', value: '78%', icon: TrendingUp, color: 'text-purple-600' },
    { label: 'Last Content Update', value: '2 days ago', icon: Calendar, color: 'text-orange-600' }
  ];

  const specializedModules = [
    {
      id: '1',
      title: 'Digital Entrepreneurship for Artisans',
      description: 'Teaching traditional artisans digital marketing and e-commerce skills',
      status: 'active',
      lastUpdate: '2024-01-15',
      enrollments: 89,
      culturalRelevance: 'Integrates traditional crafts with modern technology'
    },
    {
      id: '2',
      title: 'Water Conservation Technologies',
      description: 'Sustainable water management practices for the Sahel region',
      status: 'pending',
      lastUpdate: '2024-01-10',
      enrollments: 156,
      culturalRelevance: 'Addresses critical regional water scarcity issues'
    },
    {
      id: '3',
      title: 'Conflict Resolution & Peace Building',
      description: 'Community-based approaches to conflict resolution',
      status: 'draft',
      lastUpdate: '2024-01-08',
      enrollments: 0,
      culturalRelevance: 'Promotes community harmony and resilience'
    }
  ];

  const contentUpdates = [
    {
      id: '1',
      module: 'English Studies',
      type: 'Multimedia Addition',
      description: 'Added new Kanuri folktale audio recordings',
      date: '2024-01-15',
      status: 'completed'
    },
    {
      id: '2',
      module: 'Mathematics',
      type: 'Assessment Update',
      description: 'Updated word problems with local market scenarios',
      date: '2024-01-12',
      status: 'completed'
    },
    {
      id: '3',
      module: 'Basic Science',
      type: 'Content Refresh',
      description: 'Updated environmental lessons based on community feedback',
      date: '2024-01-10',
      status: 'in-progress'
    }
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { variant: 'default' as const, label: t.active },
      pending: { variant: 'secondary' as const, label: t.pending },
      draft: { variant: 'outline' as const, label: t.draft },
      completed: { variant: 'default' as const, label: 'Completed' },
      'in-progress': { variant: 'secondary' as const, label: 'In Progress' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig];
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  return (
    <div className="p-6 space-y-6 font-poppins bg-sand rounded-xl">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-terracotta">⚙️ {t.management}</h1>
        <Button className="flex items-center gap-2 rounded-xl bg-mosque text-white font-bold font-poppins">
          <Plus className="h-4 w-4" />
          {t.addModule}
        </Button>
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="rounded-xl bg-sky text-mosque font-poppins">
          <TabsTrigger value="overview">{t.overview}</TabsTrigger>
          <TabsTrigger value="content">{t.content}</TabsTrigger>
          <TabsTrigger value="modules">{t.modules}</TabsTrigger>
          <TabsTrigger value="analytics">{t.analytics}</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {managementStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="rounded-xl bg-accentyellow text-mosque font-poppins">
                  <CardContent className="p-4 flex flex-col items-center">
                    <Icon className={`h-8 w-8 mb-2`} />
                    <p className="text-sm font-nunito">{stat.label}</p>
                        <p className="text-2xl font-bold">{stat.value}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="content">
          <Card className="rounded-xl bg-white font-poppins">
            <CardHeader>
              <CardTitle className="text-lg text-mosque">Recent Content Updates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {contentUpdates.map((update) => (
                  <div key={update.id} className="border-l-4 border-mosque pl-4 py-2 bg-sand rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-terracotta">{update.module}</h3>
                      {getStatusBadge(update.status)}
                    </div>
                    <p className="text-sm text-mosque mb-1 font-nunito">{update.description}</p>
                    <p className="text-xs text-mosque font-nunito">{update.date}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="modules">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {specializedModules.map((mod) => (
              <Card key={mod.id} className="rounded-xl bg-sky text-mosque font-poppins">
                <CardHeader>
                  <CardTitle className="text-lg">{mod.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm font-nunito mb-2">{mod.description}</p>
                  <Badge variant="secondary" className="bg-accentyellow text-mosque rounded-xl font-nunito mb-2">{mod.status}</Badge>
                  <p className="text-xs font-nunito">{mod.culturalRelevance}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="rounded-xl bg-accentyellow text-mosque font-poppins">
              <CardHeader>
                <CardTitle className="text-lg">Student Engagement</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 font-nunito">
                  <div className="flex justify-between">
                    <span>Daily Active Users</span>
                    <span className="font-semibold">892</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Average Session Duration</span>
                    <span className="font-semibold">24 min</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Course Completion Rate</span>
                    <span className="font-semibold">78%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-xl bg-sky text-mosque font-poppins">
              <CardHeader>
                <CardTitle className="text-lg">Content Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 font-nunito">
                  <div className="flex justify-between">
                    <span>Most Popular Subject</span>
                    <span className="font-semibold">Mathematics</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Multimedia Engagement</span>
                    <span className="font-semibold">94%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Assessment Success Rate</span>
                    <span className="font-semibold">82%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CurriculumManagement;