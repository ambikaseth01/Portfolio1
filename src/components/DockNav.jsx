import React from 'react';
import { motion } from 'framer-motion';
import { User, Code2, FolderGit2, Briefcase, Trophy, Mail } from 'lucide-react';

const sections = [
    { id: 'about', icon: User, label: 'About' },
    { id: 'skills', icon: Code2, label: 'Skills' },
    { id: 'projects', icon: FolderGit2, label: 'Projects' },
    { id: 'experience', icon: Briefcase, label: 'Experience' },
    { id: 'achievements', icon: Trophy, label: 'Achievements' },
    { id: 'contact', icon: Mail, label: 'Contact' }
];

const DockNav = ({ activeSection, onNavigate }) => {
    return (
        <motion.div
            className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 pointer-events-auto"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.5 }}
        >
            <div className="glass-panel flex items-center justify-center gap-2 px-4 py-3 rounded-full shadow-2xl">
                {sections.map((section) => {
                    const Icon = section.icon;
                    const isActive = activeSection === section.id;

                    return (
                        <button
                            key={section.id}
                            onClick={() => onNavigate(section.id)}
                            className="relative group p-3 rounded-full flex items-center justify-center transition-all duration-300 outline-none"
                            title={section.label}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="activeDockIndicator"
                                    className="absolute inset-0 bg-white/10 rounded-full"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}

                            <Icon
                                size={22}
                                className={`relative z-10 transition-colors duration-300 ${isActive ? 'text-white' : 'text-white/50 group-hover:text-white/80'
                                    }`}
                            />

                            {/* Tooltip */}
                            <div className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1 bg-black/80 backdrop-blur-md rounded-md text-sm text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/10">
                                {section.label}
                            </div>
                        </button>
                    );
                })}
            </div>
        </motion.div>
    );
};

export default DockNav;
