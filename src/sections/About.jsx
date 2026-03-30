import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '../animations/motionConfig';
import FloatingCard from '../components/FloatingCard';

const About = () => {
    return (
        <section className="min-h-screen flex items-center justify-center py-20 relative w-full px-4">
            <div className="max-w-4xl w-full">
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 flex items-center gap-4">
                        <span className="text-gradient">Hello, World.</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="h-[300px]">
                        <FloatingCard>
                            <div className="text-left w-full">
                                <p className="text-lg md:text-xl text-white/80 leading-relaxed font-light">
                                    I'm a passionate developer focused on crafting clean, efficient code and engaging user interfaces. I bridge the gap between complex backend logic and seamless frontend experiences.
                                </p>
                            </div>
                        </FloatingCard>
                    </div>

                    <div className="h-[300px]">
                        <FloatingCard>
                            <div className="flex flex-col gap-6 w-full text-left">
                                <div className="p-4 rounded-xl bg-white/5 border border-white/10 relative overflow-hidden group">
                                    <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent-blue)]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <h3 className="text-sm text-white/50 uppercase tracking-widest mb-1">Education</h3>
                                    <p className="text-xl text-white font-medium relative z-10">B.Tech Student</p>
                                    <p className="text-md text-white/70 relative z-10">Manipal University Jaipur</p>
                                </div>

                                <div className="p-4 rounded-xl bg-white/5 border border-white/10 relative overflow-hidden group">
                                    <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent-pink)]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <h3 className="text-sm text-white/50 uppercase tracking-widest mb-1">Academic Performance</h3>
                                    <div className="flex items-end gap-2 relative z-10">
                                        <span className="text-4xl font-bold text-white">9.58</span>
                                        <span className="text-md text-[var(--text-muted)] mb-1">CGPA</span>
                                    </div>
                                </div>
                            </div>
                        </FloatingCard>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
