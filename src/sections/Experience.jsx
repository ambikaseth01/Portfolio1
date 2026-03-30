import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '../animations/motionConfig';
import Timeline from '../components/Timeline';

const Experience = () => {
    const experiences = [
        {
            period: 'May 2025 – Present',
            title: 'Joint Head',
            organization: 'Cyber Space Club',
            description: 'Leading club initiatives, organizing technical events, and mentoring junior members in web development and cybersecurity concepts. Fostering a collaborative environment for logical problem-solving.'
        },
        {
            period: 'Nov 2024 – May 2025',
            title: 'Junior Coordinator',
            organization: 'Cyber Space Club',
            description: 'Coordinated multiple technical workshops and hackathons. Managed event logistics and contributed to the club’s digital presence and community engagement.'
        }
    ];

    return (
        <section className="min-h-screen flex flex-col justify-center py-20 relative w-full px-4">
            <div className="max-w-5xl w-full mx-auto">
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold inline-block relative">
                        <span className="text-white relative z-10">Experience</span>
                        <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--accent-purple)] to-transparent opacity-50" />
                    </h2>
                </motion.div>

                <Timeline items={experiences} />
            </div>
        </section>
    );
};

export default Experience;
