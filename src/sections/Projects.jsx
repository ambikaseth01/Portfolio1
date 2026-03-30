import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp } from '../animations/motionConfig';
import FloatingCard from '../components/FloatingCard';
import GlassPanel from '../components/GlassPanel';
import { FolderGit2, ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projectsList = [
    {
        id: 'proj1',
        title: 'E-Commerce Dashboard',
        shortDescription: 'Analytics and management interface for online stores.',
        fullDescription: 'A comprehensive dashboard for e-commerce store owners to track sales, manage inventory, and view customer analytics. Features beautiful data visualizations and real-time updates.',
        tech: ['React', 'CSS Modules', 'Chart.js'],
        link: '#'
    },
    {
        id: 'proj2',
        title: 'Task Orchestrator',
        shortDescription: 'Collaborative task management with real-time sync.',
        fullDescription: 'A productivity tool designed for teams to orchestrate tasks effectively. Includes drag-and-drop boards, role-based access, and real-time synchronization across devices.',
        tech: ['Java', 'Spring Boot', 'PostgreSQL'],
        link: '#'
    },
    {
        id: 'future1',
        title: 'Future Project',
        shortDescription: 'Something awesome is brewing...',
        fullDescription: 'I am currently working on an exciting new project exploring LLM integrations. Stay tuned for updates!',
        tech: ['AI', 'Next.js', 'Python'],
        link: '#'
    }
];

const Projects = () => {
    const [selectedId, setSelectedId] = useState(null);

    return (
        <section className="min-h-screen flex flex-col justify-center py-20 relative w-full px-4">
            <div className="max-w-6xl w-full mx-auto">
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold flex items-center gap-4">
                        <span className="text-white">Featured Projects</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projectsList.map((project) => (
                        <div key={project.id} className="h-[350px]">
                            <FloatingCard
                                layoutId={`card-${project.id}`}
                                onClick={() => setSelectedId(project.id)}
                            >
                                <div className="flex flex-col h-full w-full text-left">
                                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-[var(--accent-blue)] mb-6 border border-white/10">
                                        <FolderGit2 size={24} />
                                    </div>

                                    <h3 className="text-2xl font-semibold mb-3 text-white">
                                        {project.title}
                                    </h3>

                                    <p className="text-white/60 mb-auto text-sm leading-relaxed">
                                        {project.shortDescription}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mt-6">
                                        {project.tech.map((t) => (
                                            <span key={t} className="text-xs px-2 py-1 rounded-md bg-white/10 text-white/80 backdrop-blur-sm border border-white/5">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </FloatingCard>
                        </div>
                    ))}
                </div>

                {/* Expanded View */}
                <AnimatePresence>
                    {selectedId && (
                        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                            <motion.div
                                className="absolute inset-0 bg-black/60 backdrop-blur-md"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setSelectedId(null)}
                            />

                            <div className="relative z-10 w-full max-w-2xl">
                                {projectsList.filter(p => p.id === selectedId).map(project => (
                                    <GlassPanel
                                        key={project.id}
                                        layoutId={`card-${project.id}`}
                                        onClose={() => setSelectedId(null)}
                                        className="!p-10"
                                    >
                                        <div className="flex flex-col gap-6">
                                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--accent-blue)]/20 to-[var(--accent-purple)]/20 flex items-center justify-center text-white border border-white/10">
                                                <FolderGit2 size={32} />
                                            </div>

                                            <h2 className="text-4xl font-bold text-white tracking-tight">{project.title}</h2>

                                            <div className="flex flex-wrap gap-3">
                                                {project.tech.map((t) => (
                                                    <span key={t} className="text-sm px-3 py-1.5 rounded-lg bg-white/10 text-white shadow-inner border border-white/10">
                                                        {t}
                                                    </span>
                                                ))}
                                            </div>

                                            <p className="text-lg text-white/80 leading-relaxed mt-4">
                                                {project.fullDescription}
                                            </p>

                                            {project.link !== '#' && (
                                                <div className="mt-6 flex gap-4">
                                                    <a href={project.link} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-white/90 transition-colors">
                                                        View Live <ArrowUpRight size={18} />
                                                    </a>
                                                    <a href={project.link} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 text-white font-semibold hover:bg-white/20 transition-colors border border-white/10">
                                                        Source Code <FaGithub size={18} />
                                                    </a>
                                                </div>
                                            )}
                                        </div>
                                    </GlassPanel>
                                ))}
                            </div>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Projects;
