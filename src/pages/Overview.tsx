import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import {
  Users,
  Activity,
  MessageSquare,
  TrendingUp,
  Server,
  Zap,
  Clock,
  Shield,
} from 'lucide-react';

interface StatCardProps {
  icon: React.ElementType;
  label: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  color: string;
}

function StatCard({ icon: Icon, label, value, change, changeType, color }: StatCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      className="glass-card rounded-2xl p-5 relative overflow-hidden group"
    >
      <div
        className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-20 group-hover:opacity-30 transition-opacity"
        style={{ background: color, filter: 'blur(40px)' }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: `${color}30` }}
          >
            <Icon className="w-5 h-5" style={{ color }} />
          </div>
          <span
            className={`text-sm font-medium ${changeType === 'positive'
              ? 'text-green-500'
              : changeType === 'negative'
                ? 'text-red-500'
                : 'text-muted-foreground'
              }`}
          >
            {change}
          </span>
        </div>

        <p className="text-muted-foreground text-sm mb-1">{label}</p>
        <p className="text-2xl font-bold text-foreground">{value}</p>
      </div>
    </motion.div>
  );
}

interface ActivityItemProps {
  action: string;
  user: string;
  time: string;
  icon: React.ElementType;
  color: string;
}

function ActivityItem({ action, user, time, icon: Icon, color }: ActivityItemProps) {
  return (
    <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-muted/50 transition-colors">
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: `${color}30` }}
      >
        <Icon className="w-5 h-5" style={{ color }} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-foreground font-medium truncate">{action}</p>
        <p className="text-muted-foreground text-sm">{user}</p>
      </div>
      <span className="text-muted-foreground text-sm flex-shrink-0">{time}</span>
    </div>
  );
}

export default function Overview() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.bento-item',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          delay: 0.2,
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { icon: Users, label: 'Total Users', value: '24.5K', change: '+12%', changeType: 'positive' as const, color: '#6941C6' },
    { icon: Server, label: 'Servers', value: '1,234', change: '+5%', changeType: 'positive' as const, color: '#3B82F6' },
    { icon: MessageSquare, label: 'Messages', value: '892K', change: '+23%', changeType: 'positive' as const, color: '#EC4899' },
    { icon: Activity, label: 'Uptime', value: '99.9%', change: 'Stable', changeType: 'neutral' as const, color: '#06B6D4' },
  ];

  const activities = [
    { action: 'New member joined', user: 'Server: Gaming Hub', time: '2m ago', icon: Users, color: '#6941C6' },
    { action: 'Command executed', user: '!play requested', time: '5m ago', icon: Zap, color: '#3B82F6' },
    { action: 'Auto-moderation', user: 'Spam detected', time: '12m ago', icon: Shield, color: '#EC4899' },
    { action: 'Server boost', user: 'Level 3 reached', time: '1h ago', icon: TrendingUp, color: '#06B6D4' },
  ];

  return (
    <div ref={containerRef} className="space-y-6">
      <div className="bento-item">
        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard Overview</h1>
        <p className="text-muted-foreground">Welcome back! Here's what's happening with your bot.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bento-item">
            <StatCard {...stat} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          className="bento-item lg:col-span-2 glass-card rounded-2xl p-6"
          whileHover={{ scale: 1.01 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-foreground">Server Health</h2>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm text-muted-foreground">All systems operational</span>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { label: 'CPU Usage', value: 32, color: 'from-vantix-purple to-vantix-pink' },
              { label: 'Memory', value: 58, color: 'from-vantix-blue to-vantix-cyan' },
              { label: 'Network', value: 24, color: 'from-green-400 to-emerald-500' },
            ].map((metric) => (
              <div key={metric.label}>
                <div className="flex justify-between mb-2">
                  <span className="text-muted-foreground text-sm">{metric.label}</span>
                  <span className="text-foreground font-medium">{metric.value}%</span>
                </div>
                <div className="h-2 bg-muted/50 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${metric.value}%` }}
                    transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
                    className={`h-full rounded-full bg-gradient-to-r ${metric.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="bento-item glass-card rounded-2xl p-6"
          whileHover={{ scale: 1.01 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
            <Clock className="w-5 h-5 text-muted-foreground" />
          </div>

          <div className="space-y-2">
            {activities.map((activity, index) => (
              <ActivityItem key={index} {...activity} />
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          className="bento-item glass-card rounded-2xl p-6"
          whileHover={{ scale: 1.01 }}
        >
          <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Send Announcement', icon: MessageSquare, color: '#6941C6' },
              { label: 'View Logs', icon: Activity, color: '#3B82F6' },
              { label: 'Manage Roles', icon: Users, color: '#EC4899' },
              { label: 'Bot Settings', icon: Zap, color: '#06B6D4' },
            ].map((action) => (
              <motion.button
                key={action.label}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors text-left"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: `${action.color}30` }}
                >
                  <action.icon className="w-5 h-5" style={{ color: action.color }} />
                </div>
                <span className="text-foreground font-medium text-sm">{action.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="bento-item glass-card rounded-2xl p-6"
          whileHover={{ scale: 1.01 }}
        >
          <h2 className="text-lg font-semibold text-foreground mb-4">Top Commands</h2>
          <div className="space-y-3">
            {[
              { command: '/play', usage: '12.5K', percent: 85 },
              { command: '/kick', usage: '8.2K', percent: 62 },
              { command: '/ban', usage: '5.1K', percent: 45 },
              { command: '/mute', usage: '3.8K', percent: 32 },
            ].map((cmd) => (
              <div key={cmd.command} className="flex items-center gap-4">
                <code className="w-20 px-3 py-1.5 rounded-lg bg-muted text-vantix-purple font-mono text-sm">
                  {cmd.command}
                </code>
                <div className="flex-1">
                  <div className="h-2 bg-muted/50 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${cmd.percent}%` }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className="h-full rounded-full bg-gradient-to-r from-vantix-purple to-vantix-pink"
                    />
                  </div>
                </div>
                <span className="text-muted-foreground text-sm w-16 text-right">{cmd.usage}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
