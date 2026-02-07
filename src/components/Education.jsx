import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

const education = [
    {
        school: 'Amrita Vishwa Vidyapeetham, Chennai',
        degree: 'BTech in Computer Science',
        year: '2024 - 2028 (Expected)',
        description: 'Specializing in MERN Stack Development.'
    },
    {
        school: 'Narayana Junior College',
        degree: 'Higher Secondary Education (12th Grade)',
        year: '2022 - 2024',
        description: 'Focused on Mathematics, Physics, and Chemistry.'
    },
    {
        school: 'Sri Chaitanya Techno School',
        degree: 'Secondary Education (10th Grade)',
        year: '2022',
        description: 'Foundation in Science and Mathematics.'
    }
];

const Education = () => {
    return (
        <section id="education" className="py-20 px-4 max-w-4xl mx-auto">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold mb-12 text-center"
            >
                Education
            </motion.h2>

            <div className="relative border-l-2 border-blue-500/30 ml-4 md:ml-12 space-y-12">
                {education.map((edu, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.5, delay: index * 0.2 }}
                        className="relative pl-8 md:pl-12"
                    >
                        <div className="absolute -left-[9px] top-0 bg-black p-1 rounded-full border border-blue-500 text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.5)]">
                            <FaGraduationCap size={16} />
                        </div>

                        <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">{edu.school}</h3>
                        <p className="text-blue-400 font-medium mb-1">{edu.degree}</p>
                        <p className="text-sm text-gray-500 mb-2 font-mono">{edu.year}</p>
                        <p className="text-gray-400 leading-relaxed">{edu.description}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Education;
