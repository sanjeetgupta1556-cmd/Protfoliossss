import React from "react";
import { motion } from "framer-motion";
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

const experiences = [
    {
        id: 1,
        role: "Senior Frontend Engineer",
        company: "TechFlow Solutions",
        location: "San Francisco, CA",
        date: "2021 - Present",
        description:
            "Leading the frontend team in building scalable SaaS products. Architected a new component library used across 5 products, improving dev efficiency by 30%.",
        tech: ["React", "TypeScript", "Tailwind", "Next.js"],
    },
    {
        id: 2,
        role: "Web Developer",
        company: "Creative Pulse Agency",
        location: "Remote",
        date: "2018 - 2021",
        description:
            "Developed custom websites and e-commerce solutions for high-profile clients in retail and hospitality. Integrated Stripe and Headless CMS.",
        tech: ["Vue.js", "Node.js", "Shopify", "SCSS"],
    },
    {
        id: 3,
        role: "Junior Developer Intern",
        company: "StartUp Inc.",
        location: "New York, NY",
        date: "2017 - 2018",
        description:
            "Assisted the development team with bug fixing, feature implementation, and QA testing. Automated manual testing tasks using Python.",
        tech: ["JavaScript", "HTML/CSS", "Python"],
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.2 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" },
    },
};

const WorkExperience = () => {
    return (
        <section id="experience" className="relative py-20 bg-slate-950 text-slate-200 overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] -z-10"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] -z-10"></div>

            <div className="container mx-auto px-4">

                {/* Section Header */}
                <div className="flex flex-col items-center text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block py-1 px-3 rounded-full bg-purple-500/10 text-purple-400 text-sm font-semibold mb-4"
                    >
                        Career Path
                    </motion.span>
                    <h2 className="text-4xl md:text-5xl font-bold !text-white mb-4">
                        Work Experience
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full"></div>
                </div>

                {/* Centered Timeline Container */}
                <div className="max-w-3xl mx-auto relative">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        {/* Vertical Line (Absolute Centered) */}
                        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-800 transform md:-translate-x-1/2 -z-10"></div>

                        {experiences.map((exp) => (
                            <motion.div
                                key={exp.id}
                                variants={itemVariants}
                                className="relative flex flex-col items-center mb-12 md:mb-16"
                            >
                                {/* Center Dot */}
                                <div className="absolute left-4 md:left-1/2 top-6 w-8 h-8 bg-slate-950 border-2 border-purple-500 rounded-full transform -translate-x-1/2 z-10 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.5)]">
                                    <FaBriefcase size={14} className="text-purple-500" />
                                </div>

                                {/* Content Card (Centered Width) */}
                                <div className="w-full md:w-[80%] max-w-2xl pl-16 md:pl-0">
                                    <div className="group bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10">

                                        {/* Top Info */}
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b border-slate-800 pb-4">
                                            <span className="text-purple-400 font-semibold text-sm flex items-center gap-1">
                                                <FaCalendarAlt size={14} /> {exp.date}
                                            </span>
                                            <span className="text-slate-500 text-xs flex items-center gap-1">
                                                <FaMapMarkerAlt size={12} /> {exp.location}
                                            </span>
                                        </div>

                                        {/* Title */}
                                        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-purple-400 transition-colors text-center md:text-left">
                                            {exp.role}
                                        </h3>
                                        <h4 className="text-slate-300 font-medium mb-4 text-sm text-center md:text-left">
                                            {exp.company}
                                        </h4>

                                        {/* Description */}
                                        <p className="text-slate-400 text-sm leading-relaxed mb-4 text-center md:text-left">
                                            {exp.description}
                                        </p>

                                        {/* Tech Stack */}
                                        <div className="flex flex-wrap justify-center md:justify-start gap-2">
                                            {exp.tech.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="px-2 py-1 rounded-md bg-slate-950 border border-slate-800 text-xs text-slate-400"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                    </div>
                                </div>

                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default WorkExperience;