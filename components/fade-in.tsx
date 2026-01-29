'use client';

import { motion } from 'framer-motion';

type FadeInProps = {
    children: React.ReactNode;
    delay?: number;
    direction?: 'up' | 'left' | 'right' | 'down';
    className?: string;
};

export default function FadeIn({ children, delay = 0, direction = 'up', className = '' }: FadeInProps) {
    const variants = {
        hidden: {
            opacity: 0,
            x: direction === 'left' ? -50 : direction === 'right' ? 50 : 0,
            y: direction === 'up' ? 50 : direction === 'down' ? -50 : 0,
        },
        visible: {
            opacity: 1,
            x: 0,
            y: 0,
            transition: {
                duration: 0.8,
                delay: delay,
                ease: 'easeOut',
            },
        },
    };

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={variants}
            className={className}
        >
            {children}
        </motion.div>
    );
}
