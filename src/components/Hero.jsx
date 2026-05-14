
import { assets } from "../assets/assets"

import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            id="home"
            className="min-h-[90vh] flex items-center bg-transparent"
        >
            <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
                <div className="md:w-1/2 mb-10 md:mb-0">
                    <h1 className="text-5xl md:text-12xl font-bold mb-4 !text-white">
                        Hi I'm <span className='text-purple-500'>Sanjeet Gupta</span>
                    </h1>
                    <h2 className="text-2xl md:text-4xl font-semibold mb-6 !text-white">Full Stack Developer</h2>
                    <p className="text-lg !text-white/60 max-w-xl leading-relaxed">
                        I create stunning web experiences with modern technologies and innovative design.
                    </p>

                    <div className='flex items-center gap-6 mt-10'>
                        <a href='#projects' className="px-8 py-3 rounded-full font-bold bg-purple-600 text-white hover:bg-purple-700 transition-all shadow-lg shadow-purple-500/20">
                            View Work
                        </a>
                        <a href='#contact' className="px-8 py-3 rounded-full font-bold border border-white/10 text-white hover:bg-white/5 transition-all">
                            Contact Me
                        </a>
                    </div>
                </div>

                {/* Right side - Profile Image */}
                <div className="md:w-1/2 flex justify-center relative">
                    <div className="relative w-64 h-64 md:w-96 md:h-96">
                        {/* Gradient Glow */}
                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 animate-pulse opacity-20 blur-3xl"></div>

                        {/* Image Container */}
                        <div className="relative w-full h-full rounded-full border-2 border-purple-500/30 p-2 z-10">
                            <motion.img
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8 }}
                                className="rounded-full w-full h-full object-cover shadow-2xl"
                                src={assets.profileImage}
                                alt="Sanjeet Gupta"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Hero;