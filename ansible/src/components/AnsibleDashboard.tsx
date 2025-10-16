import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Server, 
  Search, 
  Play, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  AlertTriangle,
  Activity,
  Filter,
  RefreshCw
} from 'lucide-react';
import { HostCard } from './HostCard';
import { StatusOverview } from './StatusOverview';
import { ExecutionLogs } from './ExecutionLogs';

export interface Host {
  id: string;
  name: string;
  ip: string;
  status: 'success' | 'error' | 'warning' | 'running' | 'pending' | 'offline';
  lastExecution: string;
  uptime: string;
  currentScript?: string;
  progress?: number;
  logs?: string[];
  environment: string;
  group: string;
}

export interface ExecutionSummary {
  total: number;
  success: number;
  error: number;
  running: number;
  pending: number;
  offline: number;
}

const mockHosts: Host[] = [
  {
    id: '1',
    name: 'web-server-01',
    ip: '192.168.1.10',
    status: 'success',
    lastExecution: '2 minutes ago',
    uptime: '15 days',
    environment: 'production',
    group: 'web-servers',
    logs: ['Task started at 14:30', 'Installing packages...', 'Configuration updated', 'Service restarted successfully']
  },
  {
    id: '2',
    name: 'db-server-01',
    ip: '192.168.1.20',
    status: 'running',
    lastExecution: 'Running',
    uptime: '8 days',
    currentScript: 'database-backup.yml',
    progress: 65,
    environment: 'production',
    group: 'database',
    logs: ['Backup started...', 'Creating dump file...', 'Compressing data...']
  },
  {
    id: '3',
    name: 'app-server-02',
    ip: '192.168.1.30',
    status: 'error',
    lastExecution: '5 minutes ago',
    uptime: '3 days',
    environment: 'staging',
    group: 'app-servers',
    logs: ['Task failed', 'Permission denied: /var/log/app', 'Exit code: 1']
  },
  {
    id: '4',
    name: 'cache-server-01',
    ip: '192.168.1.40',
    status: 'pending',
    lastExecution: 'Queued',
    uptime: '12 days',
    environment: 'production',
    group: 'cache',
    logs: ['Waiting in queue...']
  },
  {
    id: '5',
    name: 'worker-node-01',
    ip: '192.168.1.50',
    status: 'warning',
    lastExecution: '1 hour ago',
    uptime: '6 days',
    environment: 'production',
    group: 'workers',
    logs: ['Task completed with warnings', 'Some services restarted', 'Memory usage high']
  },
  {
    id: '6',
    name: 'test-server-01',
    ip: '192.168.1.60',
    status: 'offline',
    lastExecution: '2 hours ago',
    uptime: 'Offline',
    environment: 'development',
    group: 'test',
    logs: ['Connection timeout', 'Host unreachable']
  }
];

export function AnsibleDashboard() {
  const [hosts, setHosts] = useState<Host[]>(mockHosts);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedHost, setSelectedHost] = useState<Host | null>(null);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const filteredHosts = hosts.filter(host => {
    const matchesSearch = host.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         host.ip.includes(searchTerm) ||
                         host.group.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || host.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const summary: ExecutionSummary = {
    total: hosts.length,
    success: hosts.filter(h => h.status === 'success').length,
    error: hosts.filter(h => h.status === 'error').length,
    running: hosts.filter(h => h.status === 'running').length,
    pending: hosts.filter(h => h.status === 'pending').length,
    offline: hosts.filter(h => h.status === 'offline').length,
  };

  const refreshData = () => {
    setLastUpdate(new Date());
    // In a real app, this would fetch fresh data from the API
  };

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time updates
      setHosts(prevHosts => 
        prevHosts.map(host => {
          if (host.status === 'running' && host.progress) {
            const newProgress = Math.min(host.progress + Math.random() * 5, 100);
            if (newProgress >= 100) {
              return { ...host, status: 'success', progress: undefined, currentScript: undefined };
            }
            return { ...host, progress: newProgress };
          }
          return host;
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="bg-dashboard-header border-b border-border p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Activity className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-3xl font-bold text-foreground">Ansible Dashboard</h1>
              <p className="text-muted-foreground">Monitor script execution across your infrastructure</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge variant="outline" className="text-muted-foreground">
              Last updated: {lastUpdate.toLocaleTimeString()}
            </Badge>
            <Button variant="outline" size="sm" onClick={refreshData}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Status Overview */}
        <StatusOverview summary={summary} />

        {/* Filters and Search */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search hosts, IPs, or groups..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            {['all', 'success', 'error', 'running', 'pending', 'offline'].map((status) => (
              <Button
                key={status}
                variant={selectedStatus === status ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedStatus(status)}
                className="capitalize"
              >
                {status}
              </Button>
            ))}
          </div>
        </div>

        {/* Hosts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-6">
          {filteredHosts.map((host) => (
            <HostCard
              key={host.id}
              host={host}
              onClick={() => setSelectedHost(host)}
            />
          ))}
        </div>

        {/* Execution Logs Modal */}
        {selectedHost && (
          <ExecutionLogs
            host={selectedHost}
            isOpen={!!selectedHost}
            onClose={() => setSelectedHost(null)}
          />
        )}
      </div>
    </div>
  );
}