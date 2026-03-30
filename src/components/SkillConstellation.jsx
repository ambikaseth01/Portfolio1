import React, { useState } from 'react';
import { motion } from 'framer-motion';

const nodes = [
    { id: 'dsa', label: 'DSA & Logic', x: 50, y: 50, isCenter: true },
    { id: 'java', label: 'Java', x: 68, y: 35 },
    { id: 'c', label: 'C', x: 32, y: 65 },
    { id: 'html', label: 'HTML', x: 25, y: 35 },
    { id: 'css', label: 'CSS', x: 15, y: 48 },
    { id: 'react', label: 'React', x: 30, y: 80 },
    { id: 'js', label: 'JavaScript', x: 18, y: 65 },
    { id: 'oop', label: 'OOP', x: 55, y: 75 },
    { id: 'dbms', label: 'DBMS', x: 75, y: 15 },
    { id: 'comm', label: 'Communication', x: 80, y: 55 },
    { id: 'team', label: 'Teamwork', x: 85, y: 75 },
    { id: 'adapt', label: 'Adaptability', x: 15, y: 20 },
    { id: 'lead', label: 'Leadership', x: 10, y: 85 },
    { id: 'prob', label: 'Problem Solving', x: 45, y: 22 },
];

const links = [
    { source: 'dsa', target: 'java' },
    { source: 'html', target: 'css' },
    { source: 'comm', target: 'team' },
    { source: 'prob', target: 'dsa' },
    { source: 'dsa', target: 'c' },
    { source: 'java', target: 'oop' },
    { source: 'dsa', target: 'oop' },
    { source: 'css', target: 'js' },
    { source: 'html', target: 'js' },
    { source: 'js', target: 'react' },
    { source: 'java', target: 'dbms' },
    { source: 'prob', target: 'adapt' },
    { source: 'team', target: 'lead' }
];

const SkillConstellation = () => {
    const [hoveredNode, setHoveredNode] = useState(null);

    const getConnectedNodes = (nodeId) => {
        const connected = new Set([nodeId]);
        links.forEach(link => {
            if (link.source === nodeId) connected.add(link.target);
            if (link.target === nodeId) connected.add(link.source);
        });
        return connected;
    };

    const activeNodes = hoveredNode ? getConnectedNodes(hoveredNode) : new Set();

    return (
        <div
            style={{
                position: 'relative',
                width: '100%',
                height: '600px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                margin: '40px 0'
            }}
        >
            <motion.div
                style={{ width: '100%', height: '100%', maxWidth: '896px', position: 'relative' }}
                animate={{
                    y: [0, -10, 0],
                    rotate: [0, 1, -1, 0]
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            >
                {/* SVG for Connections */}
                <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}>
                    <defs>
                        <radialGradient id="lineGlow" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="var(--accent-blue)" stopOpacity="0.8" />
                            <stop offset="100%" stopColor="var(--accent-purple)" stopOpacity="0" />
                        </radialGradient>
                    </defs>
                    {links.map((link, i) => {
                        const sourceNode = nodes.find(n => n.id === link.source);
                        const targetNode = nodes.find(n => n.id === link.target);

                        if (!sourceNode || !targetNode) return null;

                        const isLinkActive = hoveredNode && (
                            (link.source === hoveredNode && activeNodes.has(link.target)) ||
                            (link.target === hoveredNode && activeNodes.has(link.source))
                        );

                        let strokeOpacity = 0.15;
                        let strokeColor = 'rgba(255,255,255,0.4)';
                        let strokeWidth = 1;

                        if (isLinkActive) {
                            strokeOpacity = 0.8;
                            strokeColor = 'var(--accent-blue)';
                            strokeWidth = 2;
                        } else if (hoveredNode) {
                            strokeOpacity = 0.05;
                        }

                        return (
                            <motion.line
                                key={i}
                                x1={`${sourceNode.x}%`}
                                y1={`${sourceNode.y}%`}
                                x2={`${targetNode.x}%`}
                                y2={`${targetNode.y}%`}
                                stroke={strokeColor}
                                strokeWidth={strokeWidth}
                                opacity={strokeOpacity}
                                animate={{ opacity: strokeOpacity, strokeWidth }}
                                transition={{ duration: 0.4 }}
                                style={{ filter: isLinkActive ? 'drop-shadow(0 0 4px var(--accent-blue))' : 'none' }}
                            />
                        );
                    })}
                </svg>

                {/* Nodes */}
                {nodes.map((node) => {
                    const isHovered = hoveredNode === node.id;
                    const isConnected = hoveredNode ? activeNodes.has(node.id) : true;
                    const isCenter = node.isCenter;

                    return (
                        <motion.div
                            key={node.id}
                            style={{
                                position: 'absolute',
                                zIndex: 10,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                transform: 'translate(-50%, -50%)',
                                cursor: 'pointer',
                                left: `${node.x}%`,
                                top: `${node.y}%`
                            }}
                            onMouseEnter={() => setHoveredNode(node.id)}
                            onMouseLeave={() => setHoveredNode(null)}
                            onClick={() => setHoveredNode(node.id)}
                            whileTap={{ scale: 1.15 }}
                            animate={{
                                opacity: isConnected ? 1 : 0.3,
                                scale: isHovered ? 1.2 : (isConnected ? 1 : 0.9),
                            }}
                            transition={{ duration: 0.3 }}
                        >
                            {/* Star / glowing point */}
                            <motion.div
                                style={{
                                    borderRadius: '50%',
                                    position: 'relative',
                                    backgroundColor: isCenter ? '#ffffff' : 'rgba(255, 255, 255, 0.9)',
                                    width: isCenter ? '14px' : '8px',
                                    height: isCenter ? '14px' : '8px',
                                    boxShadow: isCenter || isHovered
                                        ? `0 0 ${isCenter ? '25px' : '15px'} 4px var(--accent-blue), 0 0 ${isCenter ? '50px' : '30px'} var(--accent-purple)`
                                        : '0 0 10px 1px rgba(0,240,255,0.4)',
                                }}
                                animate={{
                                    boxShadow: (isCenter || isHovered)
                                        ? [`0 0 ${isCenter ? '20px' : '10px'} 2px var(--accent-blue)`, `0 0 ${isCenter ? '30px' : '20px'} 6px var(--accent-purple)`, `0 0 ${isCenter ? '20px' : '10px'} 2px var(--accent-blue)`]
                                        : '0 0 10px 1px rgba(0,240,255,0.4)'
                                }}
                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            />

                            {/* Minimal Label */}
                            <motion.span
                                style={{
                                    marginTop: '12px',
                                    fontSize: '14px',
                                    fontWeight: 500,
                                    whiteSpace: 'nowrap',
                                    color: isCenter ? '#ffffff' : 'rgba(255,255,255,0.7)',
                                    filter: 'drop-shadow(0 4px 3px rgba(0,0,0,0.5))'
                                }}
                                animate={{
                                    color: isHovered || isCenter ? '#fff' : 'rgba(255,255,255,0.7)',
                                    textShadow: isHovered || isCenter ? '0 0 10px rgba(0,240,255,0.8)' : 'none'
                                }}
                            >
                                {node.label}
                            </motion.span>
                        </motion.div>
                    );
                })}
            </motion.div>
        </div>
    );
};

export default SkillConstellation;
