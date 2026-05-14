import React from 'react';
import { motion } from 'framer-motion';

const ProjectCard = ({ project, index }) => {
    // Alternating layout: Even index = Image Left, Odd index = Image Right
    const isEven = index % 2 === 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex flex-col rounded-3xl overflow-hidden bg-[#1a1a1a] border border-white/5 hover:border-purple-500/30 transition-all duration-500 group"
        >
            {/* Image Section */}
            <div className="w-full relative overflow-hidden h-64 md:h-72">
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://images.unsplash.com/photo-1572177666062-782cf88f0156?q=80&w=800";
                    }}
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                    <div className="flex flex-wrap gap-2">
                        {project.tags?.map((tag, idx) => (
                            <span
                                key={idx}
                                className="text-[10px] font-bold uppercase tracking-wider text-white px-2 py-1 bg-purple-600/80 rounded-md backdrop-blur-sm"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="p-8 flex flex-col flex-grow space-y-4">
                {/* Title */}
                <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-purple-400 transition-colors duration-300">
                    {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-base leading-relaxed line-clamp-3">
                    {project.desc}
                </p>

                {/* Buttons */}
                <div className="pt-4 mt-auto flex items-center justify-between gap-4">
                    {/* Live Demo */}
                    <a
                        href={project.live || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white text-sm font-bold rounded-xl transition-all active:scale-95 shadow-lg shadow-purple-900/20"
                    >
                        Live Demo
                    </a>

                    {/* GitHub */}
                    <a
                        href={project.github || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center px-4 py-3 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white text-sm font-bold rounded-xl border border-white/10 transition-all active:scale-95"
                    >
                        View Code
                    </a>
                </div>
            </div>
        </motion.div>
    );
};

export default ProjectCard;