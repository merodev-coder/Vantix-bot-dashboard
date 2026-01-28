import { useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './Sidebar';
import CustomCursor from '@/components/CustomCursor';
import { ThemeProvider } from '@/components/ThemeProvider';

const pageVariants = {
  initial: { opacity: 0, scale: 0.98, y: 10 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.98, y: -10 },
};

const pageTransition = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 30,
  mass: 0.8,
};

export default function Layout() {
  const location = useLocation();
  const layoutRef = useRef<HTMLDivElement>(null);

  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <div ref={layoutRef} className="relative h-screen w-full overflow-hidden bg-background text-foreground selection:bg-vantix-purple/30 font-sans">
        <div className="fixed inset-0 z-0 bg-pattern opacity-[0.4]" />
        <CustomCursor />

        <div className="relative z-10 flex h-full w-full p-2 gap-2 lg:p-4 lg:gap-4">
          {/* Desktop Sidebar Container */}
          <div className="hidden lg:block w-72 h-full">
            <Sidebar className="h-full w-full" />
          </div>

          {/* Content Container */}
          <main className="flex-1 h-full rounded-3xl glass-panel relative overflow-hidden flex flex-col border border-border/50 shadow-2xl">
            <div className="flex-1 overflow-y-auto overflow-x-hidden p-6 lg:p-10 scrollbar-hide relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={location.pathname}
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={pageTransition}
                  className="min-h-full"
                >
                  <Outlet />
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
}
