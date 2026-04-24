export const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.2, 0, 0, 1] } },
};

export const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

export const slideInLeft = {
    hidden: { opacity: 0, x: -32 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.2, 0, 0, 1] } },
};

export const slideInRight = {
    hidden: { opacity: 0, x: 32 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.2, 0, 0, 1] } },
};

export const scaleIn = {
    hidden: { opacity: 0, scale: 0.94 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: [0.2, 0, 0, 1] } },
};

export const stagger = (delay = 0.1) => ({
    hidden: {},
    visible: { transition: { staggerChildren: delay } },
});

export const viewportOnce = { once: true, amount: 0.15 };
