import React from 'react';
import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaJava, FaGitAlt } from 'react-icons/fa';
import { SiMongodb, SiTailwindcss, SiC } from 'react-icons/si';

const skills = [
    { name: 'HTML5', icon: <FaHtml5 className="text-orange-500" /> },
    { name: 'CSS3', icon: <FaCss3Alt className="text-blue-500" /> },
    { name: 'JavaScript', icon: <FaJs className="text-yellow-400" /> },
    { name: 'React', icon: <FaReact className="text-cyan-400" /> },
    { name: 'Node.js', icon: <FaNodeJs className="text-green-500" /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-cyan-300" /> },
    { name: 'MongoDB', icon: <SiMongodb className="text-green-400" /> },
    { name: 'Java', icon: <FaJava className="text-red-500" /> },
    { name: 'C', icon: <SiC className="text-blue-300" /> },
    { name: 'Git', icon: <FaGitAlt className="text-orange-600" /> },
];

const Skills = () => {
    return (
        <section id="skills" className="py-20 px-4 max-w-6xl mx-auto">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold mb-12 text-center"
            >
                Skills
            </motion.h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {skills.map((skill, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(59, 130, 246, 0.3)" }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-secondary/50 backdrop-blur-sm p-6 rounded-xl flex flex-col items-center justify-center gap-4 border border-white/5 hover:border-blue-500/30 transition-colors"
                    >
                        <div className="text-4xl">
                            {skill.icon}
                        </div>
                        <span className="font-medium text-gray-200">{skill.name}</span>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
