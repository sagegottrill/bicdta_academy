
import React from 'react';
import AppLayout from '@/components/AppLayout';
import { AppProvider, useAppContext } from '@/contexts/AppContext';
import CurriculumNavigation from '@/components/CurriculumNavigation';
import SubjectModules from '@/components/SubjectModules';
import AssessmentSystem from '@/components/AssessmentSystem';
import MultimediaContent from '@/components/MultimediaContent';
import FeedbackSystem from '@/components/FeedbackSystem';
import CurriculumManagement from '@/components/CurriculumManagement';
import Games from '@/components/Games';

const MainContent: React.FC = () => {
  const [currentView, setCurrentView] = React.useState('subjects');
  return (
    <AppLayout currentView={currentView} setCurrentView={setCurrentView}>
      <div className="w-full">
        <div className="pt-4">
          {currentView === 'subjects' && <SubjectModules />}
          {currentView === 'assessments' && <AssessmentSystem />}
          {currentView === 'multimedia' && <MultimediaContent />}
          {currentView === 'games' && <Games />}
        </div>
      </div>
    </AppLayout>
  );
};

const Index: React.FC = () => (
  <AppProvider>
    <MainContent />
  </AppProvider>
);

export default Index;
