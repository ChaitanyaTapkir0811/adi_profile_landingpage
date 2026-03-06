import { motion } from 'framer-motion';
import { PhotoCamera, Videocam, Edit, Monitor } from '@mui/icons-material';

const services = [
    {
        icon: <Videocam sx={{ fontSize: 40 }} />,
        title: 'Cinematic Filming',
        desc: 'High-end 4K/8K recording for commercials, music videos, and documentaries with top-tier prime lenses.'
    },
    {
        icon: <Edit sx={{ fontSize: 40 }} />,
        title: 'Advanced Editing',
        desc: 'Seamless cuts, dynamic transitions, and pacing designed to keep your audience engaged from start to finish.'
    },
    {
        icon: <Monitor sx={{ fontSize: 40 }} />,
        title: 'Color Grading',
        desc: 'Professional DaVinci Resolve color pipelines to give your footage the exact emotion and Hollywood look it needs.'
    },
    {
        icon: <PhotoCamera sx={{ fontSize: 40 }} />,
        title: 'Photography',
        desc: 'Portrait, commercial, and event photography with an eye for dramatic lighting and authentic moments.'
    }
];

const ServiceList = () => {
    return (
        <section className="py-20 md:py-32 w-full bg-background min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-20 text-center"
                >
                    <span className="text-primary font-semibold tracking-widest uppercase text-xs md:text-sm mb-4 block">
                        What I Do
                    </span>
                    <h1 className="text-5xl md:text-7xl font-black mb-6 text-white uppercase tracking-tight">
                        Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-500">Services</span>
                    </h1>
                    <p className="text-textSecondary text-lg max-w-2xl mx-auto">
                        From pre-production to the final render, delivering uncompromising quality at every step of the creative process.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="bg-surface border border-white/5 rounded-3xl p-10 hover:border-primary/50 hover:bg-surfaceLight transition-colors duration-500 group relative overflow-hidden"
                        >
                            {/* Subtle background glow effect */}
                            <div className="absolute -inset-2 bg-gradient-to-r from-primary/10 to-yellow-500/10 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 z-0" />

                            <div className="relative z-10 flex flex-col h-full">
                                <div className="w-16 h-16 rounded-2xl bg-dark border border-white/10 flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform duration-500 shadow-lg">
                                    {service.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4 tracking-wide">{service.title}</h3>
                                <p className="text-textSecondary leading-relaxed flex-grow">
                                    {service.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServiceList;
