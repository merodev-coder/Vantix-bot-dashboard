import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import {
  Bell,
  Shield,
  Palette,
  Globe,
  Volume2,
  Mail,
  Lock,
  User,
  ChevronRight,
  Smartphone,
} from 'lucide-react';

interface ToggleProps {
  checked: boolean;
  onChange: () => void;
  color?: string;
}

function Toggle({ checked, onChange, color = '#6941C6' }: ToggleProps) {
  return (
    <button
      onClick={onChange}
      className={`relative w-12 h-7 rounded-full transition-colors duration-300 focus:outline-none ${checked ? '' : 'bg-muted'
        }`}
      style={{ backgroundColor: checked ? color : undefined }}
    >
      <motion.div
        className="absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-lg"
        animate={{ x: checked ? 20 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </button>
  );
}

interface SliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

function Slider({ value, onChange, min = 0, max = 100 }: SliderProps) {
  return (
    <div className="relative w-32 h-6 flex items-center">
      <div className="absolute w-full h-1.5 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-vantix-purple rounded-full"
          style={{ width: `${((value - min) / (max - min)) * 100}%` }}
        />
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="absolute w-full h-full opacity-0 cursor-pointer"
      />
      <motion.div
        className="absolute w-5 h-5 bg-white border border-border/20 rounded-full shadow-lg pointer-events-none"
        style={{ left: `calc(${((value - min) / (max - min)) * 100}% - 10px)` }}
      />
    </div>
  );
}

interface SettingItemProps {
  icon: React.ElementType;
  label: string;
  description?: string;
  children: React.ReactNode;
  color?: string;
}

function SettingItem({ icon: Icon, label, description, children, color = '#6941C6' }: SettingItemProps) {
  return (
    <div className="flex items-center justify-between py-4 px-4 hover:bg-muted/50 transition-colors">
      <div className="flex items-center gap-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: `${color}20` }}
        >
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        <div>
          <p className="text-foreground font-medium">{label}</p>
          {description && <p className="text-muted-foreground text-sm">{description}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}

interface SettingGroupProps {
  title: string;
  children: React.ReactNode;
}

function SettingGroup({ title, children }: SettingGroupProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-2xl overflow-hidden"
    >
      <div className="px-4 py-3 border-b border-border/50">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">{title}</h3>
      </div>
      <div className="divide-y divide-border/50">{children}</div>
    </motion.div>
  );
}

export default function Settings() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [settings, setSettings] = useState({
    notifications: true,
    emailAlerts: false,
    darkMode: true,
    autoUpdate: true,
    twoFactor: false,
    publicProfile: true,
    volume: 75,
    sensitivity: 50,
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.settings-group',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.2,
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div ref={containerRef} className="space-y-6 max-w-3xl">
      <div className="settings-group">
        <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your bot preferences and account settings.</p>
      </div>

      <div className="settings-group">
        <SettingGroup title="Appearance">
          <SettingItem icon={Palette} label="Dark Mode" description="Use dark theme throughout">
            <Toggle checked={settings.darkMode} onChange={() => toggleSetting('darkMode')} />
          </SettingItem>
          <SettingItem icon={Palette} label="Accent Color" description="Customize theme color">
            <div className="flex items-center gap-2">
              {['#6941C6', '#EC4899', '#3B82F6', '#06B6D4', '#10B981'].map((color) => (
                <button
                  key={color}
                  className="w-6 h-6 rounded-full transition-transform hover:scale-110"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </SettingItem>
        </SettingGroup>
      </div>

      <div className="settings-group">
        <SettingGroup title="Notifications">
          <SettingItem icon={Bell} label="Push Notifications" description="Get alerts for important events">
            <Toggle checked={settings.notifications} onChange={() => toggleSetting('notifications')} />
          </SettingItem>
          <SettingItem icon={Mail} label="Email Alerts" description="Receive updates via email">
            <Toggle checked={settings.emailAlerts} onChange={() => toggleSetting('emailAlerts')} />
          </SettingItem>
          <SettingItem icon={Volume2} label="Sound Volume" description="Adjust notification volume">
            <Slider value={settings.volume} onChange={(v) => setSettings((s) => ({ ...s, volume: v }))} />
          </SettingItem>
        </SettingGroup>
      </div>

      <div className="settings-group">
        <SettingGroup title="Security">
          <SettingItem icon={Lock} label="Two-Factor Auth" description="Add extra security to your account">
            <Toggle checked={settings.twoFactor} onChange={() => toggleSetting('twoFactor')} />
          </SettingItem>
          <SettingItem icon={Shield} label="Auto-Update" description="Keep bot updated automatically">
            <Toggle checked={settings.autoUpdate} onChange={() => toggleSetting('autoUpdate')} />
          </SettingItem>
          <SettingItem icon={User} label="Public Profile" description="Show profile to other users">
            <Toggle checked={settings.publicProfile} onChange={() => toggleSetting('publicProfile')} />
          </SettingItem>
        </SettingGroup>
      </div>

      <div className="settings-group">
        <SettingGroup title="Bot Configuration">
          <SettingItem icon={Globe} label="Command Prefix" description="Current: !">
            <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <span className="text-sm">Change</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </SettingItem>
          <SettingItem icon={Smartphone} label="Response Time" description="Adjust bot reaction speed">
            <Slider
              value={settings.sensitivity}
              onChange={(v) => setSettings((s) => ({ ...s, sensitivity: v }))}
            />
          </SettingItem>
        </SettingGroup>
      </div>

      <motion.div
        className="settings-group glass-card rounded-2xl p-4"
        whileHover={{ scale: 1.01 }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
              <Lock className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <p className="text-foreground font-medium">Danger Zone</p>
              <p className="text-muted-foreground text-sm">Delete account or reset all data</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 rounded-xl bg-red-500/10 text-red-500 font-medium text-sm hover:bg-red-500/20 transition-colors"
          >
            Manage
          </motion.button>
        </div>
      </motion.div>

      <div className="settings-group text-center pt-4">
        <p className="text-muted-foreground/60 text-sm">Vantix Dashboard v2.0.1</p>
      </div>
    </div>
  );
}
