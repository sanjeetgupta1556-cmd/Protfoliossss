import React from 'react';
import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';
import { projectsData } from '../constants/projectData';

const Projects = () => {
    return (
        <section id="projects" className="py-24 bg-[#111111] text-white relative overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px] -z-10"></div>
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] -z-10"></div>

            <div className="container mx-auto px-6 max-w-[1600px]">
                {/* Header */}
                <div className="text-center mb-24 flex flex-col items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center flex flex-col items-center"
                    >
                        <h2 className="text-4xl md:text-6xl font-bold mb-4 !text-white text-center">
                            My <span className="text-purple-500">Projects</span>
                        </h2>
                        <div className="w-[18%] h-1.5 bg-blue-500 rounded-full mx-auto"></div>
                        <p className="text-gray-400 max-w-2xl mx-auto mt-8 text-lg md:text-xl font-light text-center">
                            A showcase of my recent projects, focusing on modern web technologies and user-centric design.
                        </p>
                    </motion.div>
                </div>

                {/* Grid-based Project List */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                    {projectsData.map((project, index) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            index={index}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;