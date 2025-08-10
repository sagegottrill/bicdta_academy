import React from 'react';
import AppLayout from '@/components/AppLayout';
import { AppProvider } from '@/contexts/AppContext';
import NationalValuesSubject from '@/components/NationalValuesSubject';

export default function NationalValues() {
  const [currentView, setCurrentView] = React.useState('subjects');
  return (
    <AppProvider>
      <AppLayout currentView={currentView} setCurrentView={setCurrentView}>
        <NationalValuesSubject />
      </AppLayout>
    </AppProvider>
  );
} 