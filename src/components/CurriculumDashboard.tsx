import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAppContext } from '@/contexts/AppContext';
import { BookOpen, Users, Award, TrendingUp } from 'lucide-react';
import Mascot from './Mascot';

const CurriculumDashboard: React.FC<{ setCurrentView?: (view: string) => void }> = ({ setCurrentView }) => {
  const { currentStudent, courses, language } = useAppContext();

  const translations = {
    en: {
      welcome: 'Welcome back',
      dashboard: 'Curriculum Dashboard',
      progress: 'Overall Progress',
      courses: 'My Courses',
      achievements: 'Achievements',
      continue: 'Start',
      students: 'Active Students',
      completed: 'Lessons Completed'
    },
    ha: {
      welcome: 'Maraba da dawowa',
      dashboard: 'Dashboard na Manhaja',
      progress: 'Ci gaba gabaɗaya',
      courses: 'Darussan Na',
      achievements: 'Nasarori',
      continue: 'Ci gaba',
      students: 'Dalibai masu aiki',
      completed: 'Darussa da aka kammala'
    },
    kr: {
      welcome: 'Barka da zuwa',
      dashboard: 'Dashboard na Manhaja',
      progress: 'Ci gaba gabaɗaya',
      courses: 'Darussa na',
      achievements: 'Nasarori',
      continue: 'Fara',
      students: 'Dalibai masu aiki',
      completed: 'Darussa da aka kammala'
    }
  };

  const t = translations[language];

  const stats = [
    { icon: Users, label: t.students, value: '1,247', color: 'text-blue-600' },
    { icon: BookOpen, label: t.completed, value: '3,456', color: 'text-green-600' },
    { icon: Award, label: t.achievements, value: '892', color: 'text-yellow-600' },
    { icon: TrendingUp, label: t.progress, value: '78%', color: 'text-purple-600' }
  ];

  return (
    <div className="p-8 space-y-8 font-poppins bg-plant-pale rounded-3xl shadow-xl w-full max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center gap-6 mb-6">
        <Mascot mood="happy" message={`Welcome, ${currentStudent?.name || 'Student'}! Ready to learn and have fun?`} />
        <div className="flex-1">
          <h1 className="text-3xl font-extrabold text-plant-dark drop-shadow mb-2 flex items-center gap-3">
            👋 {t.welcome}, {currentStudent?.name || 'Student'}!
          </h1>
          <div className="text-lg text-muted-foreground font-semibold mb-2">{t.dashboard}</div>
        </div>
      </div>

      {/* Stats Grid removed */}

      {/* Progress Section removed */}

      {/* Courses Grid */}
      <div>
        <h2 className="text-xl font-bold mb-4 text-terracotta font-poppins">{t.courses}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((course) => (
            <Card key={course.id} className="hover:shadow-lg transition-shadow rounded-xl bg-white font-poppins">
              <CardHeader>
                <CardTitle className="text-lg text-mosque flex items-center gap-2">📚 {course.title}</CardTitle>
                {/* Removed grade/Primary badge from course card */}
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    {/* Removed progress label and percentage */}
                  </div>
                  <div className="flex gap-2">
                    {course.multimedia.map((type, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs bg-sand text-mosque font-nunito rounded-xl">
                        {type}
                      </Badge>
                    ))}
                  </div>
                  <Button className="w-full rounded-xl bg-mosque text-white font-bold text-lg hover:bg-palm transition font-poppins" size="sm">
                    {t.continue}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <Card className="rounded-xl bg-accentyellow text-mosque font-poppins">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">🏆 {t.achievements}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {currentStudent?.achievements.map((achievement, index) => (
              <Badge key={index} variant="secondary" className="bg-mosque text-white rounded-xl font-nunito">
                {achievement}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Specialized Modules Panel (footer, matches SubjectModules) */}
      <div className="rounded-xl bg-sky text-mosque font-poppins p-6 mb-6">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">🚀 Specialized Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border rounded-lg bg-white">
            <h3 className="font-semibold mb-2 flex items-center gap-2">💼 Digital Entrepreneurship for Artisans</h3>
            <p className="text-sm text-mosque mb-3 font-nunito">
              Learn how traditional crafts can be enhanced with digital marketing and e-commerce.
            </p>
            <span className="inline-block bg-accentyellow text-mosque rounded-xl font-nunito px-3 py-1">Coming Soon</span>
          </div>
          <div className="p-4 border rounded-lg bg-white">
            <h3 className="font-semibold mb-2 flex items-center gap-2">💧 Water Conservation Technologies</h3>
            <p className="text-sm text-mosque mb-3 font-nunito">
              Sustainable water management practices for the Sahel region.
            </p>
            <span className="inline-block bg-accentyellow text-mosque rounded-xl font-nunito px-3 py-1">Coming Soon</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurriculumDashboard;