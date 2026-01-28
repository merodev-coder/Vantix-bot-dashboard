import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingBag,
  Settings,
  Terminal,
  Menu,
  X,
  Home,
  LogOut,
} from 'lucide-react';
import { ServerSelector } from '@/components/ServerSelector';
import { ThemeToggle } from '@/components/ThemeToggle';

interface NavItem {
  path: string;
  label: string;
  icon: React.ElementType;
}

const navItems: NavItem[] = [
  { path: '/', label: 'Overview', icon: LayoutDashboard },
  { path: '/shop', label: 'Shop', icon: ShoppingBag },
  { path: '/commands', label: 'Commands', icon: Terminal },
  { path: '/settings', label: 'Settings', icon: Settings },
];

interface SidebarProps {
  className?: string;
}

export default function Sidebar({ className }: SidebarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      <motion.aside
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`glass-card rounded-3xl flex flex-col overflow-hidden border border-border/50 bg-card/80 ${className}`}
      >
        <div className="p-4 flex flex-col h-full">
          {/* Header & Server Selector */}
          <div className="mb-6 space-y-4">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-vantix-purple to-vantix-pink flex items-center justify-center shadow-lg shadow-vantix-purple/20">
                  <span className="text-white font-bold text-lg">V</span>
                </div>
                <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-vantix-purple to-vantix-pink tracking-tight">Vantix</span>
              </div>
              <ThemeToggle />
            </div>
            <ServerSelector />
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group overflow-hidden ${isActive
                    ? 'bg-vantix-purple/10 text-vantix-purple font-medium'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon className={`w-5 h-5 transition-colors ${isActive ? 'text-vantix-purple' : 'text-muted-foreground group-hover:text-foreground'}`} />
                    <span className="relative z-10">{item.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="sidebar-active"
                        className="absolute left-0 w-1 h-1/2 bg-vantix-purple rounded-r-full"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Bottom Actions (optional replacement for user box) */}
          <div className="mt-auto pt-4 border-t border-border/50 flex flex-col gap-2">
            <a
              href="https://merodev-coder.github.io/Vantix-landing-page/"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors w-full text-left"
            >
              <Home className="w-5 h-5" />
              <span>Home Page</span>
            </a>
            <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-400 hover:text-red-500 hover:bg-red-500/5 transition-colors w-full text-left">
              <LogOut className="w-5 h-5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Mobile Toggle */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 glass-card rounded-lg flex items-center justify-center border border-border/50 text-foreground shadow-sm"
      >
        {isMobileOpen ? (
          <X className="w-5 h-5" />
        ) : (
          <Menu className="w-5 h-5" />
        )}
      </motion.button>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 z-40 bg-background/80 backdrop-blur-sm"
              onClick={() => setIsMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="lg:hidden fixed left-0 top-0 h-full w-80 z-50 p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <Sidebar className="h-full w-full shadow-2xl" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
