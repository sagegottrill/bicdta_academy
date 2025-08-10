import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { UserCheck, Users, Download, RefreshCw, Lock, Settings } from 'lucide-react';
import { useAppContext } from '@/contexts/AppContext';

export function TeacherModeToggle() {
  const { isTeacherMode, setIsTeacherMode, language } = useAppContext();
  const [pin, setPin] = React.useState('');
  const [showPinInput, setShowPinInput] = React.useState(false);

  const handleToggle = () => {
    if (!isTeacherMode) {
      setShowPinInput(true);
    } else {
      setIsTeacherMode(false);
      setShowPinInput(false);
      setPin('');
    }
  };

  const handlePinSubmit = () => {
    if (pin === '1234') {
      setIsTeacherMode(true);
      setShowPinInput(false);
      setPin('');
    } else {
      alert('Invalid PIN');
    }
  };

  const getText = (key: string) => {
    const texts = {
      teacherMode: {
        en: 'Teacher Mode',
        ha: 'Yanayin Malami',
        kr: 'Yanayin Malami'
      },
      enableTeacher: {
        en: 'Enable Teacher Mode',
        ha: 'Kunna Yanayin Malami',
        kr: 'Kunna Yanayin Malami'
      },
      enterPin: {
        en: 'Enter PIN',
        ha: 'Shigar da PIN',
        kr: 'Shigar da PIN'
      },
      classManagement: {
        en: 'Class Management',
        ha: 'Sarrafa Aji',
        kr: 'Sarrafa Aji'
      },
      viewProgress: {
        en: 'View Progress',
        ha: 'Duba Ci Gaba',
        kr: 'Duba Ci Gaba'
      },
      sync: {
        en: 'Sync Data',
        ha: 'Daidaita Bayanai',
        kr: 'Daidaita Bayanai'
      }
    };
    return texts[key]?.[language] || texts[key]?.en || key;
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UserCheck className="h-5 w-5" />
          {getText('teacherMode')}
        </CardTitle>
        <CardDescription>
          {getText('enableTeacher')}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center space-x-2">
          <Switch
            id="teacher-mode"
            checked={isTeacherMode}
            onCheckedChange={handleToggle}
          />
          <Label htmlFor="teacher-mode">
            {isTeacherMode ? 'Enabled' : 'Disabled'}
          </Label>
        </div>

        {showPinInput && (
          <div className="space-y-2">
            <Label htmlFor="pin">{getText('enterPin')}</Label>
            <div className="flex gap-2">
              <Input
                id="pin"
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="1234"
              />
              <Button onClick={handlePinSubmit}>OK</Button>
            </div>
          </div>
        )}

        {isTeacherMode && (
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm">
              <Users className="h-4 w-4 mr-2" />
              {getText('classManagement')}
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              {getText('viewProgress')}
            </Button>
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              {getText('sync')}
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}