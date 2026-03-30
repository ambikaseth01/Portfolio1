import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../animations/motionConfig';
import { Trophy } from 'lucide-react';
import FloatingCard from '../components/FloatingCard';

const Achievements = () => {
    const achievements = [
        {
            title: "Dean's List Award",
            date: "Academic Year 2023",
            description: "Awarded for outstanding academic excellence."
        },
        {
            title: "Dean's List Award",
            date: "Academic Year 2024",
            description: "Awarded for exceptional academic performance and maintaining a 9.58 CGPA."
        }
    ];

    return (
        <section className="min-h-[80vh] flex flex-col justify-center py-20 relative w-full px-4">
            <div className="max-w-5xl w-full mx-auto">
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold inline-block relative">
                        <span className="text-white relative z-10">Achievements</span>
                        <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FFD700] to-transparent opacity-30" />
                    </h2>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {achievements.map((item, i) => (
                        <motion.div key={i} variants={fadeInUp} className="h-[250px]">
                            <FloatingCard>
                                <div className="flex flex-col items-center text-center">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FFD700]/20 to-[#FFA500]/20 flex items-center justify-center text-[#FFD700] border border-[#FFD700]/10 mb-6 drop-shadow-[0_0_15px_rgba(255,215,0,0.3)]">
                                        <Trophy size={32} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                                    <span className="text-sm font-medium text-[var(--accent-blue)] mb-3">{item.date}</span>
                                    <p className="text-white/70 text-sm leading-relaxed max-w-[80%]">
                                        {item.description}
                                    </p>
                                </div>
                            </FloatingCard>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Achievements;
