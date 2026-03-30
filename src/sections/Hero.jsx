import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, floatingAnimation } from '../animations/motionConfig';

const Hero = () => {
    return (
        <section className="min-h-screen flex items-center justify-center relative w-full pt-20">
            <motion.div
                className="text-center z-10 px-4 max-w-4xl"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
            >
                <motion.div variants={fadeInUp} className="mb-6 relative inline-block">
                    <motion.div
                        className="absolute -inset-1 bg-gradient-to-r from-[var(--accent-blue)] via-[var(--accent-purple)] to-[var(--accent-pink)] rounded-lg blur opacity-30"
                        variants={floatingAnimation}
                        initial="initial"
                        animate="animate"
                    />
                    <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight text-white relative">
                        Ambika Seth
                    </h1>
                </motion.div>

                <motion.p
                    variants={fadeInUp}
                    className="text-xl md:text-3xl text-white/80 font-light mt-4 max-w-2xl mx-auto leading-relaxed"
                >
                    Building <span className="text-[var(--accent-blue)] font-medium">logic-driven</span> systems and <span className="text-[var(--accent-pink)] font-medium">intuitive</span> web experiences
                </motion.p>
            </motion.div>

            {/* Decorative Orbs */}
            <motion.div
                className="absolute top-1/4 left-1/4 w-64 h-64 bg-[var(--accent-purple)] rounded-full mix-blend-screen filter blur-[100px] opacity-20"
                variants={floatingAnimation}
                initial="initial"
                animate="animate"
            />
            <motion.div
                className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--accent-blue)] rounded-full mix-blend-screen filter blur-[120px] opacity-10"
                variants={floatingAnimation}
                initial="initial"
                animate="animate"
            />
        </section>
    );
};

export default Hero;
