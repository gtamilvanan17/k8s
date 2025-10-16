import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Server, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  AlertTriangle,
  Activity,
  WifiOff,
  Terminal,
  Download,
  RefreshCw
} from 'lucide-react';
import { Host } from './AnsibleDashboard';

interface ExecutionLogsProps {
  host: Host;
  isOpen: boolean;
  onClose: () => void;
}

const statusConfig = {
  success: {
    icon: CheckCircle2,
    color: 'bg-status-success text-status-success-foreground',
    textColor: 'text-status-success'
  },
  error: {
    icon: XCircle,
    color: 'bg-status-error text-status-error-foreground',
    textColor: 'text-status-error'
  },
  warning: {
    icon: AlertTriangle,
    color: 'bg-status-warning text-status-warning-foreground',
    textColor: 'text-status-warning'
  },
  running: {
    icon: Activity,
    color: 'bg-status-running text-status-running-foreground',
    textColor: 'text-status-running'
  },
  pending: {
    icon: Clock,
    color: 'bg-status-pending text-status-pending-foreground',
    textColor: 'text-status-pending'
  },
  offline: {
    icon: WifiOff,
    color: 'bg-status-offline text-status-offline-foreground',
    textColor: 'text-status-offline'
  }
};

export function ExecutionLogs({ host, isOpen, onClose }: ExecutionLogsProps) {
  const config = statusConfig[host.status];
  const StatusIcon = config.icon;

  const downloadLogs = () => {
    const logContent = host.logs?.join('\n') || 'No logs available';
    const blob = new Blob([logContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${host.name}-logs.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] flex flex-col">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Server className="h-6 w-6 text-muted-foreground" />
              <div>
                <DialogTitle className="text-xl">{host.name}</DialogTitle>
                <p className="text-sm text-muted-foreground">{host.ip}</p>
              </div>
            </div>
            <Badge className={config.color} variant="secondary">
              <StatusIcon className="h-3 w-3 mr-1" />
              {host.status.toUpperCase()}
            </Badge>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-b border-border">
          <div>
            <p className="text-sm text-muted-foreground">Environment</p>
            <Badge variant="outline">{host.environment}</Badge>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Group</p>
            <Badge variant="outline">{host.group}</Badge>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Last Execution</p>
            <p className="text-sm font-medium">{host.lastExecution}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Uptime</p>
            <p className={`text-sm font-medium ${host.status === 'offline' ? 'text-status-error' : 'text-status-success'}`}>
              {host.uptime}
            </p>
          </div>
        </div>

        {host.currentScript && (
          <div className="py-4 border-b border-border">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold flex items-center">
                <Activity className="h-5 w-5 mr-2 text-status-running" />
                Currently Running: {host.currentScript}
              </h3>
              {host.progress !== undefined && (
                <span className="text-sm font-medium">{Math.round(host.progress)}%</span>
              )}
            </div>
            {host.progress !== undefined && (
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="bg-status-running h-2 rounded-full transition-all duration-300"
                  style={{ width: `${host.progress}%` }}
                />
              </div>
            )}
          </div>
        )}

        <div className="flex-1 flex flex-col min-h-0">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center">
              <Terminal className="h-5 w-5 mr-2" />
              Execution Logs
            </h3>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" onClick={downloadLogs}>
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
          
          <ScrollArea className="flex-1 rounded-lg border bg-muted/20 p-4">
            <div className="font-mono text-sm space-y-1">
              {host.logs && host.logs.length > 0 ? (
                host.logs.map((log, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <span className="text-muted-foreground text-xs mt-1 min-w-[60px]">
                      {String(index + 1).padStart(3, '0')}
                    </span>
                    <span className={`${
                      log.includes('error') || log.includes('failed') || log.includes('Exit code') ? 'text-status-error' :
                      log.includes('success') || log.includes('completed') || log.includes('restarted successfully') ? 'text-status-success' :
                      log.includes('warning') || log.includes('Memory usage') ? 'text-status-warning' :
                      'text-foreground'
                    }`}>
                      {log}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-muted-foreground italic">No logs available</div>
              )}
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}