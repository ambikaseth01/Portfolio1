// transitions.js
export const easings = {
    easeOutQuart: [0.25, 1, 0.5, 1],
    easeInOutQuint: [0.83, 0, 0.17, 1],
    easeOutExpo: [0.16, 1, 0.3, 1],
    smooth: [0.4, 0, 0.2, 1],
};

export const springConfig = {
    gentle: { type: "spring", bounce: 0.1, duration: 0.6 },
    bouncy: { type: "spring", bounce: 0.4, duration: 0.8 },
    slow: { type: "spring", bounce: 0, duration: 1.2 }
};
