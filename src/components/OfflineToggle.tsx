import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sun, Wifi, WifiOff, Zap } from 'lucide-react';

interface OfflineToggleProps {
  isOffline: boolean;
  lowDataMode: boolean;
  onOfflineToggle: () => void;
  onLowDataToggle: () => void;
}

const OfflineToggle: React.FC<OfflineToggleProps> = ({ 
  isOffline, 
  lowDataMode, 
  onOfflineToggle, 
  onLowDataToggle 
}) => {
  return (
    <div className="flex items-center space-x-2">
      <Button
        variant={isOffline ? "default" : "outline"}
        size="sm"
        onClick={onOfflineToggle}
        className={`${isOffline ? 'bg-hausa-yellow text-mosque-green' : 'border-hausa-yellow hover:bg-hausa-yellow/10'} transition-all duration-200`}
      >
        <Sun className="w-3 h-3 mr-1" />
        {isOffline ? 'Offline' : 'Online'}
      </Button>
      
      <Button
        variant={lowDataMode ? "default" : "outline"}
        size="sm"
        onClick={onLowDataToggle}
        className={`${lowDataMode ? 'bg-palm-olive text-white' : 'border-palm-olive hover:bg-palm-olive/10'} transition-all duration-200`}
      >
        <Zap className="w-3 h-3 mr-1" />
        Low Data
      </Button>
    </div>
  );
};

export default OfflineToggle;