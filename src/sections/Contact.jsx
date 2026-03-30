import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '../animations/motionConfig';
import { Mail } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';

const Contact = () => {
    return (
        <section className="min-h-[60vh] flex flex-col items-center justify-center py-20 relative w-full px-4 mb-20">
            <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="text-center max-w-2xl"
            >
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                    <span className="text-white">Let's Connect</span>
                </h2>

                <p className="text-lg text-white/60 mb-12 font-light">
                    Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>

                <div className="flex items-center justify-center gap-8">
                    <motion.a
                        href="mailto:contact@ambikaseth.com"
                        className="group relative flex items-center justify-center w-16 h-16 rounded-2xl glass-panel border border-white/10 hover:border-white/30 transition-all duration-300"
                        whileHover={{ y: -5, scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-[var(--accent-blue)]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                        <Mail size={28} className="text-white/80 group-hover:text-white relative z-10 transition-colors" />
                    </motion.a>

                    <motion.a
                        href="https://linkedin.com/in/ambikaseth"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative flex items-center justify-center w-16 h-16 rounded-2xl glass-panel border border-white/10 hover:border-white/30 transition-all duration-300"
                        whileHover={{ y: -5, scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-[var(--accent-blue)]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                        <FaLinkedin size={28} className="text-white/80 group-hover:text-white relative z-10 transition-colors" />
                    </motion.a>
                </div>
            </motion.div>
        </section>
    );
};

export default Contact;
