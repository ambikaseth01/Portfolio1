import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import clsx from 'clsx';
import { cardHover } from '../animations/motionConfig';

const FloatingCard = ({ children, className, onClick, layoutId, isActive }) => {
    const ref = useRef(null);
    const [isHovered, setIsHovered] = useState(false);

    // Mouse position for 3D effect
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Spring settings for smooth 3D rotation
    const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

    // Map mouse position to rotation angle
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

    const handleMouseMove = (e) => {
        if (!ref.current || isActive) return;

        const rect = ref.current.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
        setIsHovered(false);
    };

    return (
        <div className="perspective-container" style={{ width: '100%', height: '100%' }}>
            <motion.div
                ref={ref}
                layoutId={layoutId}
                className={clsx("glass-card preserve-3d cursor-pointer h-full w-full", className)}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={handleMouseLeave}
                onClick={onClick}
                style={{
                    rotateX: isActive ? 0 : rotateX,
                    rotateY: isActive ? 0 : rotateY,
                }}
                variants={cardHover}
                whileHover={isActive ? undefined : "hover"}
                whileTap={isActive ? undefined : "tap"}
                initial="initial"
                animate="animate"
            >
                <div
                    className="relative z-10 h-full w-full p-6 flex flex-col items-center justify-center text-center transform-gpu"
                    style={{ transform: isActive ? 'none' : 'translateZ(50px)' }}
                >
                    {children}
                </div>
            </motion.div>
        </div>
    );
};

export default FloatingCard;
