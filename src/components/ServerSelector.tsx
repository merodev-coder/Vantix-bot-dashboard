import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check, Server, Plus } from 'lucide-react';

interface Server {
    id: string;
    name: string;
    icon?: string;
}

const servers: Server[] = [
    { id: '1', name: 'Vantix Official' },
    { id: '2', name: 'Gaming Hub' },
    { id: '3', name: 'Design Community' },
];

export function ServerSelector() {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedServer, setSelectedServer] = useState(servers[0]);

    return (
        <div className="relative">
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-colors gap-2"
                whileTap={{ scale: 0.98 }}
            >
                <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-vantix-purple to-vantix-pink flex items-center justify-center text-white font-bold text-xs shrink-0">
                        {selectedServer.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div className="text-left truncate">
                        <p className="text-sm font-medium text-foreground truncate">{selectedServer.name}</p>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Server</p>
                    </div>
                </div>
                <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
                        <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                            className="absolute top-full left-0 right-0 mt-2 z-20 bg-[#161618] border border-white/10 rounded-xl shadow-xl overflow-hidden p-1.5 flex flex-col gap-1"
                        >
                            {servers.map((server) => (
                                <button
                                    key={server.id}
                                    onClick={() => {
                                        setSelectedServer(server);
                                        setIsOpen(false);
                                    }}
                                    className={`w-full flex items-center gap-3 p-2 rounded-lg transition-colors ${selectedServer.id === server.id ? 'bg-white/10' : 'hover:bg-white/5'
                                        }`}
                                >
                                    <div className="w-6 h-6 rounded bg-gradient-to-br from-vantix-purple to-vantix-pink flex items-center justify-center text-white text-[10px] font-bold">
                                        {server.name.substring(0, 2).toUpperCase()}
                                    </div>
                                    <span className="text-sm text-foreground flex-1 text-left truncate">{server.name}</span>
                                    {selectedServer.id === server.id && <Check className="w-3.5 h-3.5 text-vantix-purple" />}
                                </button>
                            ))}
                            <div className="h-px bg-white/5 my-0.5" />
                            <button className="w-full flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors text-sm">
                                <div className="w-6 h-6 rounded border border-dashed border-white/20 flex items-center justify-center">
                                    <Plus className="w-3.5 h-3.5" />
                                </div>
                                <span>Add Server</span>
                            </button>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
