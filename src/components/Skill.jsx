import React from 'react';
import { motion } from 'framer-motion';
import SkillCard from './SkillCard';
import { skillCategories } from '../constants/skillData';

const Skill = () => {
   return (
      <motion.section
         initial={{ opacity: 0 }}
         whileInView={{ opacity: 1 }}
         transition={{ duration: 1 }}
         viewport={{ once: true }}
         id="skill"
         className="py-24 bg-[#111111] text-white"
      >
         <div className="container mx-auto px-6">
            {/* Section Heading */}
            <div className="flex flex-col items-center text-center mb-16">
               <motion.h2
                  initial={{ y: -20 }}
                  whileInView={{ y: 0 }}
                  className="text-4xl md:text-5xl font-bold mb-4 text-center !text-white"
               >
                  My <span className="text-purple-500">Skills</span>
               </motion.h2>
               <div className="w-20 h-1 bg-purple-500 mx-auto rounded-full"></div>
               <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-center">
                  A comprehensive overview of the technologies and tools I use to bring ideas to life.
               </p>
            </div>

            {/* Skills Grid - Using the separate SkillCard component */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {skillCategories.map((category, index) => (
                  <SkillCard
                     key={index}
                     category={category}
                     index={index}
                  />
               ))}
            </div>
         </div>
      </motion.section>
   );
};

export default Skill;