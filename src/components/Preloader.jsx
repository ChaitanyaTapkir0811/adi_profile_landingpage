import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const Preloader = ({ onComplete }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCount((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(onComplete, 500);
                    return 100;
                }
                return prev + Math.floor(Math.random() * 5) + 1;
            });
        }, 30);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
            className="fixed inset-0 z-[10000] bg-background flex flex-col items-center justify-center p-8"
        >
            <div className="relative w-full max-w-md">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${count}%` }}
                    className="h-[1px] bg-primary mb-4"
                />
                <div className="flex justify-between items-end">
                    <span className="text-4xl md:text-6xl font-black text-white tracking-tighter">
                        ADI<span className="text-primary">TYA</span>
                    </span>
                    <span className="text-xl md:text-2xl font-mono text-primary">
                        {count}%
                    </span>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-12 text-[10px] tracking-[0.5em] text-textSecondary uppercase"
            >
                Portfolio © 2026
            </motion.div>
        </motion.div>
    );
};

export default Preloader;
