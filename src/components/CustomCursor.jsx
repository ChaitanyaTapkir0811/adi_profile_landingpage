import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor = () => {
    const [isHovered, setIsHovered] = useState(false);
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 250 };
    const shadowX = useSpring(cursorX, springConfig);
    const shadowY = useSpring(cursorY, springConfig);

    useEffect(() => {
        const moveCursor = (e) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        const handleHover = (e) => {
            if (e.target.closest('button, a, .interactive')) {
                setIsHovered(true);
            } else {
                setIsHovered(false);
            }
        };

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('mouseover', handleHover);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mouseover', handleHover);
        };
    }, []);

    return (
        <div className="hidden lg:block">
            {/* Single Elegant Ring Cursor */}
            <motion.div
                className="fixed top-0 left-0 w-8 h-8 border border-primary/50 rounded-full pointer-events-none z-[9999]"
                style={{
                    x: shadowX,
                    y: shadowY,
                    translateX: '-50%',
                    translateY: '-50%',
                    scale: isHovered ? 2 : 1,
                    backgroundColor: isHovered ? 'rgba(var(--primary-rgb), 0.1)' : 'transparent',
                    borderColor: isHovered ? 'rgba(var(--primary-rgb), 0.8)' : 'rgba(var(--primary-rgb), 0.5)',
                }}
                transition={{ type: 'spring', damping: 30, stiffness: 200, mass: 0.5 }}
            />
        </div>
    );
};

export default CustomCursor;
