import React from 'react';
import { motion } from 'framer-motion';

const Timeline = ({ items }) => {
    return (
        <div className="relative pl-8 md:pl-0 max-w-3xl mx-auto w-full">
            {/* Glowing center line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-white/10 transform md:-translate-x-1/2">
                <motion.div
                    className="absolute top-0 left-0 right-0 w-full bg-[var(--accent-blue)]"
                    initial={{ height: 0, opacity: 0 }}
                    whileInView={{ height: '100%', opacity: 0.8 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                    style={{
                        boxShadow: '0 0 20px var(--accent-blue), 0 0 40px var(--accent-blue)'
                    }}
                />
            </div>

            <div className="space-y-12">
                {items.map((item, index) => {
                    const isLeft = index % 2 === 0;
                    return (
                        <motion.div
                            key={index}
                            className={`relative flex flex-col md:flex-row items-center w-full ${isLeft ? 'md:justify-start' : 'md:justify-end'}`}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-100px' }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                        >
                            {/* Timeline dot */}
                            <div className="absolute left-[-37px] md:left-1/2 flex items-center justify-center w-8 h-8 rounded-full transform md:-translate-x-1/2 bg-[#0A0A18] border-2 border-[var(--accent-blue)] z-10 box-shadow-glow">
                                <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                            </div>

                            {/* Content Card */}
                            <div className={`w-full md:w-[45%] ${isLeft ? 'md:pr-10' : 'md:pl-10'}`}>
                                <div className="glass-card p-6 rounded-2xl border border-white/10 hover:border-white/20 transition-colors">
                                    <div className="flex flex-col gap-2">
                                        <span className="text-sm font-semibold tracking-wider text-[var(--accent-blue)]">
                                            {item.period}
                                        </span>
                                        <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                                        <h4 className="text-md text-white/70 mb-4">{item.organization}</h4>
                                        <p className="text-sm text-white/60 leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

export default Timeline;
