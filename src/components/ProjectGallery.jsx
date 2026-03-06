import { motion } from 'framer-motion';

const projects = [
    { id: 1, title: 'Neon Nights', category: 'Music Video', img: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80', height: 'h-96' },
    { id: 2, title: 'Urban Jungle', category: 'Photography', img: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80', height: 'h-64' },
    { id: 3, title: 'Corporate Identity', category: 'Commercial Brand', img: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&q=80', height: 'h-80' },
    { id: 4, title: 'The Silent Sea', category: 'Documentary', img: 'https://images.unsplash.com/photo-1518991669955-9c7e68ee60e3?w=800&q=80', height: 'h-96' },
    { id: 5, title: 'Automotive Excellence', category: 'Commercial Video', img: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80', height: 'h-72' },
    { id: 6, title: 'Weddings', category: 'Event Recap', img: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80', height: 'h-80' },
];

const ProjectGallery = () => {
    return (
        <section className="py-12 md:py-24 bg-background min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-16 text-center"
                >
                    <span className="text-primary font-semibold tracking-widest uppercase text-xs md:text-sm mb-4 block">
                        Portfolio
                    </span>
                    <h1 className="text-5xl md:text-7xl font-black mb-6 text-white uppercase tracking-tight">
                        Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-500">Works</span>
                    </h1>
                    <p className="text-textSecondary text-lg max-w-2xl mx-auto">
                        A curated collection of my best video edits, commercial projects, and high-end photography.
                    </p>
                </motion.div>

                {/* Masonry layout using CSS columns */}
                <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                            className={`relative rounded-3xl overflow-hidden group break-inside-avoid shadow-xl bg-surface cursor-pointer ${project.height}`}
                        >
                            <img
                                src={project.img}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

                            <div className="absolute bottom-0 left-0 p-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                <span className="text-primary text-xs font-bold tracking-wider uppercase mb-2 block">
                                    {project.category}
                                </span>
                                <h3 className="text-2xl font-bold text-white drop-shadow-md">
                                    {project.title}
                                </h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectGallery;
