import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { 
  Server, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  AlertTriangle,
  Activity,
  Wifi,
  WifiOff,
  Eye
} from 'lucide-react';
import { Host } from './AnsibleDashboard';

interface HostCardProps {
  host: Host;
  onClick: () => void;
}

const statusConfig = {
  success: {
    icon: CheckCircle2,
    color: 'bg-status-success text-status-success-foreground',
    bgColor: 'bg-status-success/10',
    borderColor: 'border-status-success/20'
  },
  error: {
    icon: XCircle,
    color: 'bg-status-error text-status-error-foreground',
    bgColor: 'bg-status-error/10',
    borderColor: 'border-status-error/20'
  },
  warning: {
    icon: AlertTriangle,
    color: 'bg-status-warning text-status-warning-foreground',
    bgColor: 'bg-status-warning/10',
    borderColor: 'border-status-warning/20'
  },
  running: {
    icon: Activity,
    color: 'bg-status-running text-status-running-foreground',
    bgColor: 'bg-status-running/10',
    borderColor: 'border-status-running/20'
  },
  pending: {
    icon: Clock,
    color: 'bg-status-pending text-status-pending-foreground',
    bgColor: 'bg-status-pending/10',
    borderColor: 'border-status-pending/20'
  },
  offline: {
    icon: WifiOff,
    color: 'bg-status-offline text-status-offline-foreground',
    bgColor: 'bg-status-offline/10',
    borderColor: 'border-status-offline/20'
  }
};

export function HostCard({ host, onClick }: HostCardProps) {
  const config = statusConfig[host.status];
  const StatusIcon = config.icon;

  return (
    <Card className={`transition-all duration-200 hover:scale-105 hover:shadow-lg cursor-pointer border-2 ${config.borderColor} ${config.bgColor}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Server className="h-5 w-5 text-muted-foreground" />
            <CardTitle className="text-lg">{host.name}</CardTitle>
          </div>
          <Badge className={`${config.color} animate-pulse`} variant="secondary">
            <StatusIcon className="h-3 w-3 mr-1" />
            {host.status.toUpperCase()}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">{host.ip}</p>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Environment</p>
            <Badge variant="outline" className="text-xs">
              {host.environment}
            </Badge>
          </div>
          <div>
            <p className="text-muted-foreground">Group</p>
            <Badge variant="outline" className="text-xs">
              {host.group}
            </Badge>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Last Execution</span>
            <span>{host.lastExecution}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Uptime</span>
            <span className={host.status === 'offline' ? 'text-status-error' : 'text-status-success'}>
              {host.uptime}
            </span>
          </div>
        </div>

        {host.currentScript && (
          <div className="space-y-2">
            <div className="text-sm">
              <span className="text-muted-foreground">Running: </span>
              <span className="font-medium">{host.currentScript}</span>
            </div>
            {host.progress !== undefined && (
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>Progress</span>
                  <span>{Math.round(host.progress)}%</span>
                </div>
                <Progress value={host.progress} className="h-2" />
              </div>
            )}
          </div>
        )}

        <Button 
          variant="outline" 
          size="sm" 
          onClick={onClick}
          className="w-full mt-4"
        >
          <Eye className="h-4 w-4 mr-2" />
          View Details
        </Button>
      </CardContent>
    </Card>
  );
}