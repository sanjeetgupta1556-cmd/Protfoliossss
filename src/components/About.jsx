

import React from "react";
import { motion } from "framer-motion";
import { FaGraduationCap, FaCode, FaProjectDiagram } from "react-icons/fa";

const About = () => {
    const infoCards = [
        {
            icon: <FaCode className="text-2xl text-purple-500" />,
            title: "Experience",
            description: "2+ Years in Full Stack Development",
        },
        {
            icon: <FaGraduationCap className="text-2xl text-purple-500" />,
            title: "Education",
            description: "B.Tech in Computer Science",
        },
        {
            icon: <FaProjectDiagram className="text-2xl text-purple-500" />,
            title: "Projects",
            description: "Built 20+ Modern Web Apps",
        },
    ];

    return (
        <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            id="about"
            className="py-24 bg-[#111111] text-white"
        >
            <div className="container mx-auto px-6">
                {/* Section Heading */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 !text-white">
                        About <span className="text-purple-500">Me</span>
                    </h2>
                    <div className="w-20 h-1 bg-purple-500 mx-auto rounded-full"></div>
                </div>

                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Left Side: Image with decorative elements */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/3 flex justify-center"
                    >
                        <div className="relative group">
                            {/* Decorative background blocks */}
                            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-purple-500 rounded-2xl z-0 transition-transform group-hover:translate-x-2 group-hover:translate-y-2 duration-300"></div>

                            <div className="relative z-10 overflow-hidden rounded-2xl bg-gradient-to-br from-purple-500/20 to-transparent p-1">
                                {/* UPDATED IMAGE SOURCE BELOW */}
                                <img
                                    src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                    alt="Profile"
                                    className="w-full h-auto max-w-sm rounded-xl object-cover grayscale hover:grayscale-0 transition-all duration-500"
                                />
                            </div>

                            {/* Floating element */}
                            <div className="absolute -bottom-6 -right-6 bg-[#1a1a1a] p-4 rounded-xl shadow-xl border border-white/10 z-20 hidden md:block">
                                <p className="text-purple-500 font-bold text-xl">100%</p>
                                <p className="text-xs text-gray-400">Passionate & Driven</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Side: Bio and Cards */}
                    <div className="w-full lg:w-2/3">
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            viewport={{ once: true }}
                            className="text-lg text-gray-300 leading-relaxed mb-10 text-center lg:text-left"
                        >
                            I am a passionate Full Stack Developer with a strong foundation in modern web technologies.
                            I specialize in building high-performance, scalable applications that provide exceptional user experiences.
                            My journey in tech is driven by a constant desire to learn and innovate, bridging the gap between
                            complex backend logic and beautiful, intuitive frontend designs.
                        </motion.p>

                        {/* Info Cards Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {infoCards.map((card, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="p-6 rounded-2xl bg-[#1a1a1a] border border-white/5 hover:border-purple-500/30 hover:bg-purple-500/5 transition-all duration-300 group cursor-default"
                                >
                                    <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                                        {card.icon}
                                    </div>
                                    <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
                                    <p className="text-sm text-gray-400">{card.description}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Call to action or skills summary snippet */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                            className="mt-12 flex flex-wrap gap-4 justify-center lg:justify-start"
                        >
                            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-400">React.js</span>
                            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-400">Node.js</span>
                            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-400">MongoDB</span>
                            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-400">Tailwind CSS</span>
                        </motion.div>
                    </div>
                </div>
            </div>
        </motion.section>
    );
};

export default About;
