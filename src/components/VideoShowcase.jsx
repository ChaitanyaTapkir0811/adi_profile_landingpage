import { motion } from 'framer-motion';

const VideoShowcase = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };

    return (
        <section className="py-24 bg-surfaceLight w-full relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                    className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6"
                >
                    <div className="max-w-2xl">
                        <motion.h2
                            variants={itemVariants}
                            className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 text-white uppercase tracking-tight"
                        >
                            Video Editing <br /><span className="text-primary italic font-serif lowercase tracking-normal">Mastery</span>
                        </motion.h2>
                        <motion.p
                            variants={itemVariants}
                            className="text-textSecondary text-lg"
                        >
                            Seamless transitions, perfect color grading, and dynamic storytelling. Transforming raw footage into cinematic experiences that captivate your audience.
                        </motion.p>
                    </div>
                </motion.div>

                {/* Video layout */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:h-[600px]"
                >
                    {/* Main large video */}
                    <motion.div
                        variants={itemVariants}
                        className="group relative lg:col-span-8 aspect-video lg:aspect-auto bg-dark rounded-3xl overflow-hidden shadow-2xl shadow-black/50"
                    >
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center backdrop-blur-sm cursor-pointer shadow-[0_0_40px_rgba(245,176,65,0.4)] group-hover:scale-110 transition-transform duration-300">
                                <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[16px] border-l-black border-b-[10px] border-b-transparent ml-2" />
                            </div>
                        </div>

                        <div className="absolute bottom-0 left-0 p-8 w-full">
                            <span className="inline-block px-3 py-1 mb-3 text-xs font-bold tracking-wider text-black bg-primary rounded-full uppercase">Hero Reel</span>
                            <h3 className="text-3xl font-bold text-white mb-2">Commercial Cinematic Cut</h3>
                            <p className="text-textSecondary text-sm font-medium">Color Grading / Sound Design / VFX</p>
                        </div>
                    </motion.div>

                    {/* Secondary smaller videos */}
                    <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 grid-rows-2 gap-6 lg:h-full">
                        <motion.div
                            variants={itemVariants}
                            className="group relative lg:h-full aspect-video lg:aspect-auto bg-dark rounded-3xl overflow-hidden shadow-xl"
                        >
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
                            <div className="absolute bottom-0 left-0 p-6">
                                <h4 className="text-xl font-bold text-white mb-1">Music Video Cut</h4>
                                <p className="text-primary text-xs font-semibold uppercase tracking-wider">Fast-paced</p>
                            </div>
                        </motion.div>

                        <motion.div
                            variants={itemVariants}
                            className="group relative lg:h-full aspect-video lg:aspect-auto bg-dark rounded-3xl overflow-hidden shadow-xl"
                        >
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
                            <div className="absolute bottom-0 left-0 p-6">
                                <h4 className="text-xl font-bold text-white mb-1">Documentary</h4>
                                <p className="text-primary text-xs font-semibold uppercase tracking-wider">Storytelling</p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default VideoShowcase;
