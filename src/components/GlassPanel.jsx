import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { expandPanel } from '../animations/motionConfig';
import { X } from 'lucide-react';

const GlassPanel = ({ children, className, layoutId, onClose }) => {
    return (
        <motion.div
            layoutId={layoutId}
            className={clsx("glass-panel relative w-full h-full max-w-4xl max-h-[80vh] overflow-y-auto z-50 p-8", className)}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={expandPanel}
        >
            {onClose && (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onClose();
                    }}
                    className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 transition-colors z-50 text-white/70 hover:text-white"
                >
                    <X size={24} />
                </button>
            )}
            <div className="relative z-10 w-full h-full">
                {children}
            </div>
        </motion.div>
    );
};

export default GlassPanel;
