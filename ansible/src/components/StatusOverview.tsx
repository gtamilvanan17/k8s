import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  AlertTriangle,
  Activity,
  WifiOff,
  Server
} from 'lucide-react';
import { ExecutionSummary } from './AnsibleDashboard';

interface StatusOverviewProps {
  summary: ExecutionSummary;
}

const statusItems = [
  {
    key: 'total',
    label: 'Total Hosts',
    icon: Server,
    color: 'text-foreground',
    bgColor: 'bg-muted/20'
  },
  {
    key: 'success',
    label: 'Success',
    icon: CheckCircle2,
    color: 'text-status-success',
    bgColor: 'bg-status-success/10'
  },
  {
    key: 'running',
    label: 'Running',
    icon: Activity,
    color: 'text-status-running',
    bgColor: 'bg-status-running/10'
  },
  {
    key: 'pending',
    label: 'Pending',
    icon: Clock,
    color: 'text-status-pending',
    bgColor: 'bg-status-pending/10'
  },
  {
    key: 'error',
    label: 'Failed',
    icon: XCircle,
    color: 'text-status-error',
    bgColor: 'bg-status-error/10'
  },
  {
    key: 'offline',
    label: 'Offline',
    icon: WifiOff,
    color: 'text-status-offline',
    bgColor: 'bg-status-offline/10'
  }
] as const;

export function StatusOverview({ summary }: StatusOverviewProps) {
  const getSuccessRate = () => {
    if (summary.total === 0) return 0;
    return Math.round((summary.success / summary.total) * 100);
  };

  return (
    <div className="mb-8">
      <div className="mb-4">
        <h2 className="text-2xl font-semibold mb-2">Infrastructure Overview</h2>
        <p className="text-muted-foreground">
          {summary.total} hosts monitored with {getSuccessRate()}% success rate
        </p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {statusItems.map((item) => {
          const Icon = item.icon;
          const value = summary[item.key as keyof ExecutionSummary];
          
          return (
            <Card key={item.key} className={`${item.bgColor} border-border/50 transition-all duration-200 hover:scale-105`}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">
                      {item.label}
                    </p>
                    <p className={`text-2xl font-bold ${item.color}`}>
                      {value}
                    </p>
                  </div>
                  <Icon className={`h-8 w-8 ${item.color} opacity-80`} />
                </div>
                
                {item.key !== 'total' && summary.total > 0 && (
                  <div className="mt-2">
                    <div className="w-full bg-muted/30 rounded-full h-1.5">
                      <div 
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          item.key === 'success' ? 'bg-status-success' :
                          item.key === 'running' ? 'bg-status-running' :
                          item.key === 'pending' ? 'bg-status-pending' :
                          item.key === 'error' ? 'bg-status-error' :
                          'bg-status-offline'
                        }`}
                        style={{ width: `${(value / summary.total) * 100}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {Math.round((value / summary.total) * 100)}%
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}