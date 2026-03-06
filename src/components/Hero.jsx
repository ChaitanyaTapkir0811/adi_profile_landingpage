import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

// Scramble Text component tailored to start blank until delay is hit
const ScrambledText = ({ text, delay }) => {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*$";
    const [display, setDisplay] = useState("");

    useEffect(() => {
        let iteration = 0;
        let interval = null;

        const timer = setTimeout(() => {
            setDisplay(text.split("").map(c => c === " " ? " " : letters[0]).join(""));
            interval = setInterval(() => {
                setDisplay(prev =>
                    text.split("").map((char, index) => {
                        if (index < iteration) return text[index];
                        if (char === " ") return " ";
                        return letters[Math.floor(Math.random() * letters.length)];
                    }).join("")
                );

                if (iteration >= text.length) clearInterval(interval);
                iteration += 1 / 3;
            }, 30);
        }, delay * 1000);

        return () => {
            clearInterval(interval);
            clearTimeout(timer);
        };
    }, [text, delay]);

    return <span>{display}</span>;
};

const Hero = () => {
    const { scrollYProgress } = useScroll();
    const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

    // Background Image representing landscape and silhouette
    const bgImage = "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1920&q=80";

    return (
        <div className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black text-white">

            {/* LAYER 1: The Mountain Landscape Scene (Final Background) */}
            <motion.div
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 3.5, duration: 2.5, ease: "easeOut" }}
                style={{ y }}
                className="absolute inset-0 z-10 will-change-transform"
            >
                <img src={bgImage} alt="Mountain landscape" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40" />
            </motion.div>

            {/* LAYER 1B: Solid Black screen that covers the image until the portal expands. Fades out directly. */}
            <motion.div
                animate={{ opacity: [1, 1, 0, 0] }}
                transition={{ duration: 7, times: [0, (2.9 / 7), (3.0 / 7), 1] }}
                className="absolute inset-0 bg-black z-15 pointer-events-none"
            />

            {/* LAYER 2: The Portal Expanse */}
            <motion.div
                animate={{
                    // 0s-2.9s: Hidden (opacity 0)
                    // 3s: Appears as a diamond 15vw
                    // 4.5s: Expands to cover full screen
                    // 5.5s: Fades out
                    width: ['0vw', '0vw', '0vw', '15vw', '30vw', '300vw', '300vw'],
                    height: ['0vw', '0vw', '0vw', '15vw', '30vw', '300vw', '300vw'],
                    opacity: [0, 0, 0, 1, 1, 1, 0],
                    borderWidth: ['2px', '2px', '2px', '4px', '10px', '100px', '100px'],
                    rotateZ: [45, 45, 45, 45, 45, 45, 45]
                }}
                transition={{
                    duration: 7,
                    times: [0, (2.6 / 7), (2.9 / 7), (3.0 / 7), (3.8 / 7), (5.0 / 7), 1],
                    ease: [0.76, 0, 0.24, 1] // smooth expand
                }}
                style={{
                    boxShadow: '0 0 0 300vw black', // Massive shadow blocks outside
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-[#c5a358] z-20 pointer-events-none"
            />

            {/* LAYER 3: Lens Flare Reveal (Triggers as Portal Opens) */}
            <motion.div
                animate={{
                    opacity: [0, 0, 0.8, 0],
                    left: ["40%", "40%", "60%", "100%"],
                    scale: [1, 1, 3, 5]
                }}
                transition={{ duration: 7, times: [0, (3.2 / 7), (3.8 / 7), (4.8 / 7)] }}
                className="absolute top-[40%] w-32 md:w-96 h-[2px] bg-white rounded-full blur-[8px] z-25 -rotate-45 pointer-events-none"
                style={{ boxShadow: '0 0 60px 30px rgba(197,163,88,0.7)' }}
            />

            {/* LAYER 4: Frame 1 & 2 Visuals (Crystal & Texts fading out) */}

            {/* The Text Under The Shape */}
            <motion.div
                animate={{ opacity: [0, 1, 1, 0], y: [10, 0, 0, -10] }}
                transition={{ duration: 7, times: [0, (0.5 / 7), (2.4 / 7), (2.8 / 7)] }}
                className="absolute top-[65%] left-1/2 -translate-x-1/2 flex flex-col items-center z-30 pointer-events-none"
            >
                {/* <div className="text-[#c5a358] tracking-[1.2em] font-light text-xl md:text-2xl ml-3 mb-2">ADIYA</div> */}
                <div className="text-white/60 tracking-[0.3em] font-mono text-[10px] md:text-[11px]">77% CAPTURED</div>
            </motion.div>

            {/* Origami Crystal (Fades out when portal starts) */}
            <motion.div
                animate={{ opacity: [0, 1, 1, 1, 0] }}
                transition={{ duration: 7, times: [0, (0.5 / 7), (1.5 / 7), (2.7 / 7), (3.0 / 7)] }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
                style={{ perspective: 1200 }}
            >
                {/* Center solid flat */}
                <motion.div
                    animate={{
                        rotateZ: [45, 135, 225],
                        scale: [0.8, 1, 1.2],
                    }}
                    transition={{ duration: 3.2, ease: "linear" }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[15vw] h-[15vw] md:w-40 md:h-40 border border-[#c5a358] bg-black/60 backdrop-blur-sm"
                />

                {/* 3D layer 1 */}
                <motion.div
                    animate={{
                        rotateZ: [45, 135, 225],
                        rotateX: [0, 55, 55],
                        rotateY: [0, 35, 75],
                        scale: [0.8, 1.2, 1.6]
                    }}
                    transition={{ duration: 3.2, times: [0, 0.4, 1], ease: "easeInOut" }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[15vw] h-[15vw] md:w-40 md:h-40 border-[2px] border-[#c5a358] shadow-[inset_0_0_20px_rgba(197,163,88,0.2)]"
                    style={{ transformStyle: 'preserve-3d' }}
                />

                {/* 3D layer 2 */}
                <motion.div
                    animate={{
                        rotateZ: [45, 135, 225],
                        rotateX: [0, -55, -55],
                        rotateY: [0, -35, -75],
                        scale: [0.8, 1.2, 1.6]
                    }}
                    transition={{ duration: 3.2, times: [0, 0.4, 1], ease: "easeInOut" }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[15vw] h-[15vw] md:w-40 md:h-40 border-[2px] border-[#c5a358] shadow-[inset_0_0_20px_rgba(197,163,88,0.2)]"
                    style={{ transformStyle: 'preserve-3d' }}
                />
            </motion.div>

            {/* Top Left Logo (Appears at 4.2s as portal is large) — commented out to remove duplicate "ADIYA" text */}
            {/* <motion.div
                animate={{ opacity: [0, 0, 1, 1], scale: [0.8, 0.8, 1, 1] }}
                transition={{ duration: 7, times: [0, (4.0 / 7), (4.5 / 7), 1] }}
                className="absolute top-8 left-8 md:top-12 md:left-12 z-50 text-[#c5a358] tracking-[0.4em] font-medium text-lg md:text-xl pointer-events-none"
            >
                ADIYA
            </motion.div> */}

            {/* LAYER 5: Final Text Sequences (Starts at 5s) */}
            <div className="relative z-40 text-center px-6 max-w-7xl mx-auto flex flex-col items-center justify-center w-full h-full pointer-events-none">

                <motion.div
                    initial={{ opacity: 0, y: -60, scale: 1.1 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 5.2, duration: 0.8, type: "spring", stiffness: 100, damping: 20 }}
                    className="overflow-hidden"
                >
                    <h1 className="text-[clamp(3.5rem,10vw,8rem)] font-black leading-[0.85] tracking-tighter uppercase text-white drop-shadow-2xl">
                        CRAFTING
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 5.7, duration: 0.1 }}
                    className="text-[clamp(3.5rem,10vw,8rem)] font-black leading-[0.85] tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-b from-[#e3caa5] via-[#c5a358] to-[#927840] my-[-5px] md:my-[-15px] z-10 drop-shadow-[0_10px_30px_rgba(197,163,88,0.3)]"
                >
                    <ScrambledText text="VIRTUAL" delay={5.7} />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 6.2, duration: 0.8, type: "spring", stiffness: 100, damping: 20 }}
                    className="overflow-hidden"
                >
                    <h1 className="text-[clamp(3.5rem,10vw,8rem)] font-black leading-[0.85] tracking-tighter uppercase text-white drop-shadow-2xl">
                        VISUAL STORIES
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 6.8, duration: 1, ease: 'easeOut' }}
                    className="mt-6 md:mt-8 text-xs md:text-sm text-white/80 max-w-lg md:max-w-2xl mx-auto font-light tracking-wide md:tracking-wider leading-relaxed"
                >
                    Aditya Shete — Refined frames and cinematic storytelling curated through a premium lens of creative precision.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 7.2, duration: 0.8, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-8 mt-8 pointer-events-auto"
                >
                    <Button
                        component={Link}
                        to="/projects"
                        variant="contained"
                        size="large"
                        endIcon={<ArrowForward />}
                        className="interactive w-56 sm:w-auto"
                        sx={{
                            bgcolor: '#c5a358',
                            color: '#000',
                            fontWeight: 600,
                            px: { xs: 6, md: 8 },
                            py: { xs: 1.5, md: 2 },
                            borderRadius: '2px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.2em',
                            fontSize: { xs: '0.7rem', md: '0.75rem' },
                            boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                            '&:hover': { bgcolor: '#b48e47', transform: 'translateY(-3px)', boxShadow: '0 15px 40px rgba(197, 163, 88, 0.2)' }
                        }}
                    >
                        Works
                    </Button>
                    <Button
                        component={Link}
                        to="/contact"
                        variant="outlined"
                        size="large"
                        className="interactive w-56 sm:w-auto"
                        sx={{
                            color: '#fff',
                            borderColor: 'rgba(255,255,255,0.1)',
                            px: { xs: 6, md: 8 },
                            py: { xs: 1.5, md: 2 },
                            borderRadius: '2px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.2em',
                            fontSize: { xs: '0.7rem', md: '0.75rem' },
                            '&:hover': { borderColor: '#c5a358', color: '#c5a358', bgcolor: 'transparent', transform: 'translateY(-3px)' }
                        }}
                    >
                        Talk
                    </Button>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 8, duration: 1.5 }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none"
            >
                <span className="text-[7px] text-[#c5a358]/60 mb-2 tracking-[0.6em] uppercase">Deep Dive</span>
                <div className="w-[1px] h-10 md:h-12 bg-gradient-to-b from-[#c5a358]/40 to-transparent relative overflow-hidden">
                    <motion.div
                        animate={{ y: ['-100%', '100%'] }}
                        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                        className="absolute top-0 left-0 w-full h-1/3 bg-[#c5a358]"
                    />
                </div>
            </motion.div>
        </div>
    );
};

export default Hero;
