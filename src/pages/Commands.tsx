import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { Search, Terminal, Shield, Music, Gamepad2, Wand2, BarChart3, Copy, Check } from 'lucide-react';

interface Command {
  name: string;
  description: string;
  usage: string;
  category: string;
}

interface Category {
  id: string;
  name: string;
  icon: React.ElementType;
}

const categories: Category[] = [
  { id: 'all', name: 'All', icon: Terminal },
  { id: 'moderation', name: 'Moderation', icon: Shield },
  { id: 'music', name: 'Music', icon: Music },
  { id: 'fun', name: 'Fun', icon: Gamepad2 },
  { id: 'utility', name: 'Utility', icon: Wand2 },
  { id: 'analytics', name: 'Analytics', icon: BarChart3 },
];

const commands: Command[] = [
  { name: 'ban', description: 'Ban a user from the server', usage: '/ban @user [reason]', category: 'moderation' },
  { name: 'kick', description: 'Kick a user from the server', usage: '/kick @user [reason]', category: 'moderation' },
  { name: 'mute', description: 'Mute a user temporarily', usage: '/mute @user [duration]', category: 'moderation' },
  { name: 'warn', description: 'Issue a warning to a user', usage: '/warn @user [reason]', category: 'moderation' },
  { name: 'clear', description: 'Delete multiple messages', usage: '/clear [amount]', category: 'moderation' },
  { name: 'lock', description: 'Lock a channel', usage: '/lock [#channel]', category: 'moderation' },
  { name: 'play', description: 'Play music from URL or search', usage: '/play <query>', category: 'music' },
  { name: 'skip', description: 'Skip current song', usage: '/skip', category: 'music' },
  { name: 'queue', description: 'View the music queue', usage: '/queue', category: 'music' },
  { name: 'pause', description: 'Pause the music', usage: '/pause', category: 'music' },
  { name: 'resume', description: 'Resume the music', usage: '/resume', category: 'music' },
  { name: 'volume', description: 'Adjust playback volume', usage: '/volume <1-100>', category: 'music' },
  { name: 'meme', description: 'Get a random meme', usage: '/meme', category: 'fun' },
  { name: 'joke', description: 'Tell a random joke', usage: '/joke', category: 'fun' },
  { name: 'roll', description: 'Roll a dice', usage: '/roll [sides]', category: 'fun' },
  { name: '8ball', description: 'Ask the magic 8-ball', usage: '/8ball <question>', category: 'fun' },
  { name: 'coinflip', description: 'Flip a coin', usage: '/coinflip', category: 'fun' },
  { name: 'rps', description: 'Play rock paper scissors', usage: '/rps <choice>', category: 'fun' },
  { name: 'avatar', description: 'Get user avatar', usage: '/avatar [@user]', category: 'utility' },
  { name: 'serverinfo', description: 'Show server information', usage: '/serverinfo', category: 'utility' },
  { name: 'userinfo', description: 'Show user information', usage: '/userinfo [@user]', category: 'utility' },
  { name: 'poll', description: 'Create a poll', usage: '/poll <question> <options>', category: 'utility' },
  { name: 'reminder', description: 'Set a reminder', usage: '/reminder <time> <message>', category: 'utility' },
  { name: 'stats', description: 'View bot statistics', usage: '/stats', category: 'analytics' },
  { name: 'leaderboard', description: 'Show activity leaderboard', usage: '/leaderboard', category: 'analytics' },
];

function CommandItem({ command }: { command: Command }) {
  const [copied, setCopied] = useState(false);

  const copyCommand = () => {
    navigator.clipboard.writeText(command.usage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-vantix-purple/30 transition-all hover:bg-muted/30"
    >
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-lg bg-vantix-purple/10 flex items-center justify-center shrink-0 text-vantix-purple">
          <Terminal className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            /{command.name}
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground uppercase tracking-wider font-medium">
              {command.category}
            </span>
          </h3>
          <p className="text-sm text-muted-foreground">{command.description}</p>
        </div>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto mt-2 sm:mt-0 bg-muted/30 p-1.5 rounded-lg border border-border/50">
        <code className="flex-1 sm:flex-none text-xs text-foreground font-mono px-2 truncate min-w-[150px] max-w-[200px]">
          {command.usage}
        </code>
        <div className="relative">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={copyCommand}
            className="p-1.5 rounded-md hover:bg-background text-muted-foreground hover:text-foreground transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
          </motion.button>

          <AnimatePresence>
            {copied && (
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: -30 }}
                exit={{ opacity: 0 }}
                className="absolute left-1/2 -translate-x-1/2 -top-2 text-xs bg-black text-white px-2 py-1 rounded shadow-lg pointer-events-none whitespace-nowrap"
              >
                Copied!
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

export default function Commands() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.commands-anim',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.05,
          ease: 'power2.out',
          delay: 0.1,
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const filteredCommands = commands.filter((cmd) => {
    const matchesSearch =
      cmd.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cmd.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || cmd.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div ref={containerRef} className="space-y-6 max-w-5xl mx-auto">
      <div className="commands-anim flex flex-col md:flex-row gap-6 items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-vantix-purple to-vantix-pink mb-2">
            Command Library
          </h1>
          <p className="text-muted-foreground max-w-lg">
            Complete reference of all {commands.length} available commands.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search commands..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-vantix-purple/20 transition-all shadow-sm"
          />
        </div>
      </div>

      <div className="commands-anim flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap border ${selectedCategory === category.id
              ? 'bg-foreground text-background border-foreground'
              : 'bg-card text-muted-foreground border-border/50 hover:border-foreground/20 hover:text-foreground'
              }`}
          >
            <category.icon className="w-3.5 h-3.5" />
            {category.name}
          </button>
        ))}
      </div>

      <div className="commands-anim space-y-3 min-h-[400px]">
        <AnimatePresence mode="popLayout">
          {filteredCommands.length > 0 ? (
            filteredCommands.map((command) => (
              <CommandItem key={command.name} command={command} />
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-20 text-muted-foreground"
            >
              <Terminal className="w-16 h-16 mb-4 opacity-20" />
              <p>No commands found matching "{searchQuery}"</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
