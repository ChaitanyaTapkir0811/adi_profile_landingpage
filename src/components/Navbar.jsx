import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

import { FiMenu, FiX } from 'react-icons/fi';

const NavLink = ({ link, isActive }) => {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const [display, setDisplay] = useState(link.name);
    const [isHovered, setIsHovered] = useState(false);

    const startScramble = () => {
        setIsHovered(true);
        let iteration = 0;
        const interval = setInterval(() => {
            setDisplay(prev =>
                link.name.split("").map((char, index) => {
                    if (index < iteration) return link.name[index];
                    if (char === " ") return " ";
                    return letters[Math.floor(Math.random() * letters.length)];
                }).join("")
            );

            if (iteration >= link.name.length) clearInterval(interval);
            iteration += 1 / 2;
        }, 30);
    };

    const stopScramble = () => {
        setIsHovered(false);
        setDisplay(link.name);
    };

    return (
        <Link
            to={link.path}
            onMouseEnter={startScramble}
            onMouseLeave={stopScramble}
            className={`relative text-[11px] font-bold tracking-[0.2em] uppercase transition-colors px-4 py-2 ${isActive ? 'text-primary' : 'text-textSecondary hover:text-white'
                }`}
        >
            <span className="relative z-10">{display}</span>
            {isActive && (
                <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-4 right-4 h-[1px] bg-primary rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
            )}
            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute inset-0 bg-primary/5 rounded-sm -z-0 blur-sm"
                    />
                )}
            </AnimatePresence>
        </Link>
    );
};

const Navbar = () => {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { name: 'Home', path: '/' },
        { name: 'Projects', path: '/projects' },
        { name: 'Services', path: '/services' },
        { name: 'Contact', path: '/contact' },
    ];

    const isActive = (path) => {
        if (path === '/' && location.pathname !== '/') return false;
        return location.pathname.startsWith(path);
    };

    return (
        <nav className="fixed top-0 w-full z-50 bg-background/60 backdrop-blur-xl border-b border-white/5">
            <div className="max-w-7xl mx-auto px-6 sm:px-8">
                <div className="flex items-center justify-between h-20">
                    <Link to="/" className="text-xl font-black tracking-[-0.05em] text-white z-50">
                        ADI<span className="text-primary italic">TYA</span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:block">
                        <div className="flex items-center space-x-2">
                            {links.map((link) => (
                                <NavLink
                                    key={link.name}
                                    link={link}
                                    isActive={isActive(link.path)}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden z-50">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-textSecondary hover:text-white focus:outline-none transition-transform active:scale-95"
                        >
                            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, clipPath: 'circle(0% at 100% 0%)' }}
                        animate={{ opacity: 1, clipPath: 'circle(150% at 100% 0%)' }}
                        exit={{ opacity: 0, clipPath: 'circle(0% at 100% 0%)' }}
                        transition={{ duration: 0.6, ease: "circOut" }}
                        className="md:hidden absolute top-0 left-0 w-full h-screen bg-surface pt-32 px-10"
                    >
                        <div className="flex flex-col space-y-8 text-left">
                            {links.map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 + i * 0.1 }}
                                >
                                    <Link
                                        to={link.path}
                                        onClick={() => setIsOpen(false)}
                                        className={`text-5xl font-black tracking-tighter uppercase ${isActive(link.path) ? 'text-primary' : 'text-textSecondary/20 hover:text-white'
                                            } transition-colors duration-500`}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
