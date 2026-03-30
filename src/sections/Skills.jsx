import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '../animations/motionConfig';
import SkillConstellation from '../components/SkillConstellation';

const Skills = () => {
    return (
        <section className="min-h-screen flex flex-col items-center justify-center py-20 relative w-full px-4">
            <div className="max-w-6xl w-full">
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold inline-block relative">
                        <span className="text-white relative z-10">Technical Constellation</span>
                        <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--accent-blue)] to-transparent opacity-50" />
                    </h2>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="w-full flex justify-center"
                >
                    <SkillConstellation />
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
