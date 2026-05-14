import React from 'react';
import { motion } from 'framer-motion';

const SkillCard = ({ category, index }) => {
   return (
      <motion.div
         initial={{ opacity: 0, y: 50 }}
         whileInView={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.5, delay: index * 0.1 }}
         viewport={{ once: true }}
         className="p-8 rounded-2xl bg-[#1a1a1a] border border-white/5 hover:border-purple-500/50 transition-all duration-300 group"
      >
         {/* Card Header */}
         <div className="flex flex-col items-center gap-2 mb-4 text-center">
            <div className="text-4xl group-hover:scale-110 transition-transform mb-2">
               <category.icon className={category.color} />
            </div>
            <h3 className="text-2xl font-semibold group-hover:text-white transition-colors">
               {category.title}
            </h3>
         </div>

         {/* Description */}
         <p className="text-gray-400 text-sm mb-6 leading-relaxed text-center">
            {category.desc}
         </p>

         {/* Tech Tags/Badges */}
         <div className="flex flex-wrap justify-center gap-2">
            {category.techs.map((tech, i) => (
               <span
                  key={i}
                  className="px-3 py-1 text-xs font-medium bg-white/5 text-gray-300 rounded-full border border-white/5 hover:bg-purple-500/20 hover:border-purple-500/30 transition-colors"
               >
                  {tech}
               </span>
            ))}
         </div>
      </motion.div>
   );
};

export default SkillCard;
