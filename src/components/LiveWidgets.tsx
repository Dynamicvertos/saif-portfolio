'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaServer, FaClock, FaCodeBranch, FaCloud, FaTerminal, FaDocker, FaCoffee } from 'react-icons/fa';
import { SiKubernetes } from 'react-icons/si';

// Live Clock Widget
export function LiveClock() {
  const [time, setTime] = useState<string>('');
  const [date, setDate] = useState<string>('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }));
      setDate(now.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' }));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="widget-card">
      <div className="flex items-center gap-2 mb-3">
        <FaClock className="text-primary-400" size={14} />
        <span className="text-xs text-dark-400 font-medium uppercase tracking-wider">Local Time</span>
      </div>
      <div className="font-mono text-2xl text-white font-bold tracking-wide">{time}</div>
      <div className="text-sm text-dark-400 mt-1">{date}</div>
      <div className="flex items-center gap-2 mt-3">
        <span className="status-dot" />
        <span className="text-xs text-accent-emerald">IST (UTC+5:30)</span>
      </div>
    </div>
  );
}

// Server Status Widget
export function ServerStatus() {
  const [uptime, setUptime] = useState(99.97);
  const [requests, setRequests] = useState(12847);

  useEffect(() => {
    const interval = setInterval(() => {
      setUptime(prev => Math.min(99.99, prev + (Math.random() * 0.01 - 0.005)));
      setRequests(prev => prev + Math.floor(Math.random() * 5));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const services = [
    { name: 'API Gateway', status: 'healthy', latency: '12ms' },
    { name: 'Database', status: 'healthy', latency: '3ms' },
    { name: 'Cache Layer', status: 'healthy', latency: '1ms' },
    { name: 'CDN', status: 'healthy', latency: '8ms' },
  ];

  return (
    <div className="widget-card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FaServer className="text-accent-emerald" size={14} />
          <span className="text-xs text-dark-400 font-medium uppercase tracking-wider">System Status</span>
        </div>
        <span className="chip text-xs !bg-accent-emerald/10 !text-accent-emerald !border-accent-emerald/20">
          All Systems Go
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-dark-800/50 rounded-lg p-3">
          <div className="text-xs text-dark-400">Uptime</div>
          <div className="text-lg font-mono font-bold text-accent-emerald">{uptime.toFixed(2)}%</div>
        </div>
        <div className="bg-dark-800/50 rounded-lg p-3">
          <div className="text-xs text-dark-400">Requests/hr</div>
          <div className="text-lg font-mono font-bold text-primary-400">{requests.toLocaleString()}</div>
        </div>
      </div>
      <div className="space-y-2">
        {services.map((service) => (
          <div key={service.name} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald" />
              <span className="text-dark-300">{service.name}</span>
            </div>
            <span className="text-dark-500 font-mono">{service.latency}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// GitHub Activity Widget
export function GitHubActivity() {
  const [commits, setCommits] = useState(847);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCommits(prev => prev + Math.floor(Math.random() * 2));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const activities = [
    { type: 'push', repo: 'EduLive-Platform', time: '2h ago', branch: 'feat/webrtc-relay' },
    { type: 'merge', repo: 'BaaS-Infrastructure', time: '5h ago', branch: 'fix/aurora-pooling' },
    { type: 'push', repo: 'Judge0-Engine', time: '1d ago', branch: 'perf/scaling-policies' },
    { type: 'push', repo: 'Payment-Platform', time: '2d ago', branch: 'feat/transaction-api' },
  ];

  return (
    <div className="widget-card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FaCodeBranch className="text-accent-purple" size={14} />
          <span className="text-xs text-dark-400 font-medium uppercase tracking-wider">Git Activity</span>
        </div>
        <span className="text-xs font-mono text-dark-500">{commits} commits</span>
      </div>
      <div className="space-y-3">
        {activities.map((act, i) => (
          <div key={i} className="flex items-start gap-3 text-xs">
            <div className={`mt-1 w-1.5 h-1.5 rounded-full shrink-0 ${act.type === 'merge' ? 'bg-accent-purple' : 'bg-accent-emerald'}`} />
            <div className="min-w-0">
              <div className="text-dark-300 truncate">
                <span className="text-primary-400">{act.repo}</span>
              </div>
              <div className="text-dark-500 font-mono truncate">{act.branch}</div>
            </div>
            <span className="text-dark-600 shrink-0 ml-auto">{act.time}</span>
          </div>
        ))}
      </div>
      {/* Contribution Graph Mini */}
      <div className="mt-4 pt-3 border-t border-dark-700/50">
        <div className="flex gap-0.5">
          {Array.from({ length: 52 }, (_, i) => (
            <div key={i} className="flex flex-col gap-0.5">
              {Array.from({ length: 7 }, (_, j) => {
                // Use deterministic calculation based on indices instead of Math.random
                const intensityKey = (i * 13 + j * 7) % 100;
                const intensity = intensityKey / 100;
                return (
                  <div
                    key={j}
                    className="w-1.5 h-1.5 rounded-sm"
                    style={{
                      backgroundColor: intensity > 0.8
                        ? 'rgb(99, 102, 241)'
                        : intensity > 0.5
                        ? 'rgba(99, 102, 241, 0.5)'
                        : intensity > 0.2
                        ? 'rgba(99, 102, 241, 0.2)'
                        : 'rgba(30, 41, 59, 0.8)',
                    }}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Cloud Infrastructure Widget
export function CloudInfra() {
  const [cpu, setCpu] = useState(42);
  const [memory, setMemory] = useState(67);
  const [network, setNetwork] = useState(23);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpu(prev => Math.max(20, Math.min(85, prev + (Math.random() * 10 - 5))));
      setMemory(prev => Math.max(40, Math.min(90, prev + (Math.random() * 6 - 3))));
      setNetwork(prev => Math.max(10, Math.min(60, prev + (Math.random() * 8 - 4))));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="widget-card">
      <div className="flex items-center gap-2 mb-4">
        <FaCloud className="text-accent-cyan" size={14} />
        <span className="text-xs text-dark-400 font-medium uppercase tracking-wider">AWS Infrastructure</span>
      </div>
      <div className="space-y-3">
        <MetricBar label="CPU Usage" value={cpu} color="from-accent-cyan to-primary-500" />
        <MetricBar label="Memory" value={memory} color="from-primary-500 to-accent-purple" />
        <MetricBar label="Network I/O" value={network} color="from-accent-emerald to-accent-cyan" />
      </div>
      <div className="mt-4 pt-3 border-t border-dark-700/50">
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-dark-800/50 rounded-lg p-2">
            <FaCloud className="mx-auto text-amber-400 mb-1" size={16} />
            <div className="text-[10px] text-dark-400">3 Regions</div>
          </div>
          <div className="bg-dark-800/50 rounded-lg p-2">
            <SiKubernetes className="mx-auto text-blue-400 mb-1" size={16} />
            <div className="text-[10px] text-dark-400">EKS Cluster</div>
          </div>
          <div className="bg-dark-800/50 rounded-lg p-2">
            <FaDocker className="mx-auto text-cyan-400 mb-1" size={16} />
            <div className="text-[10px] text-dark-400">12 Pods</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-dark-400">{label}</span>
        <span className="text-dark-300 font-mono">{Math.round(value)}%</span>
      </div>
      <div className="h-1.5 bg-dark-800 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

// Terminal Widget
export function TerminalWidget() {
  const [lines, setLines] = useState<string[]>([]);
  const commands = [
    '$ kubectl get pods -n production',
    '  NAME                    READY   STATUS    RESTARTS',
    '  api-server-7d4f8c9b6   2/2     Running   0',
    '  judge0-engine-5c6d7e   3/3     Running   0',
    '  redis-cache-8f9a0b1    1/1     Running   0',
    '$ docker stats --no-stream',
    '  CONTAINER     CPU %   MEM USAGE',
    '  api-gateway   2.34%   256MiB',
    '  postgres-db   1.12%   512MiB',
    '$ aws ecs describe-services --cluster prod',
    '  ✓ Services: 4 ACTIVE',
    '  ✓ Desired: 8 | Running: 8',
    '  ✓ Health: ALL HEALTHY',
    '$ git log --oneline -5',
    '  a3f7c2d feat: WebRTC relay optimization',
    '  b8e4d1a fix: Aurora connection pooling',
    '  c9f5e2b perf: Redis cache warmup',
    '  d1a6f3c docs: API documentation update',
    '  e2b7a4d chore: CI/CD pipeline tuning',
  ];

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < commands.length) {
        setLines(prev => [...prev.slice(-8), commands[i]]);
        i++;
      } else {
        i = 0;
        setLines([]);
      }
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="terminal-window">
      <div className="terminal-header">
        <div className="terminal-dot bg-red-500" />
        <div className="terminal-dot bg-yellow-500" />
        <div className="terminal-dot bg-green-500" />
        <span className="ml-2 text-xs text-dark-400 font-mono">saif@aws-prod ~ terminal</span>
      </div>
      <div className="p-4 font-mono text-xs space-y-1 min-h-[200px]">
        {lines.map((line, i) => {
          if (!line) return null;
          return (
            <motion.div
              key={`${i}-${line}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={line.startsWith('$') ? 'text-accent-emerald' : line.startsWith('  ✓') ? 'text-accent-cyan' : 'text-dark-400'}
            >
              {line}
            </motion.div>
          );
        })}
        <span className="inline-block w-2 h-4 bg-primary-400 animate-pulse" />
      </div>
    </div>
  );
}

// Coffee Counter Widget
export function CoffeeCounter() {
  const [cups, setCups] = useState(1247);

  useEffect(() => {
    const interval = setInterval(() => {
      setCups(prev => prev + 1);
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="widget-card text-center">
      <FaCoffee className="mx-auto text-amber-400 mb-2" size={24} />
      <div className="text-2xl font-bold text-white font-mono">{cups}</div>
      <div className="text-xs text-dark-400 mt-1">Cups of Coffee & Counting</div>
    </div>
  );
}

// Coding Stats Widget
export function CodingStats() {
  const stats = [
    { label: 'Lines of Code', value: '150K+', color: 'text-primary-400' },
    { label: 'Projects Built', value: '15+', color: 'text-accent-purple' },
    { label: 'AWS Services', value: '12+', color: 'text-amber-400' },
    { label: 'Deployments', value: '300+', color: 'text-accent-emerald' },
  ];

  return (
    <div className="widget-card">
      <div className="flex items-center gap-2 mb-4">
        <FaTerminal className="text-primary-400" size={14} />
        <span className="text-xs text-dark-400 font-medium uppercase tracking-wider">Dev Stats</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-dark-800/50 rounded-lg p-3 text-center">
            <div className={`text-xl font-bold font-mono ${stat.color}`}>{stat.value}</div>
            <div className="text-[10px] text-dark-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
