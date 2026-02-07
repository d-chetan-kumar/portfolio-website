import React from 'react';
import { motion } from 'framer-motion';
import spotify from '../assets/project_1_image.png';

const projects = [
    {
        title: 'Spotify UI Clone',
        description: 'A static Spotify UI clone built using only HTML and CSS. This project focuses purely on layout and styling as part of my frontend learning process. No backend or functional features included.',
        tech: ['HTML', 'CSS'],
        link: 'https://chetans-spotify-clone.vercel.app/', // Add actual link
        github: 'https://github.com/d-chetan-kumar/spotify-ui-clone', // Add actual link
    },

    // Add more projects here
];

const Projects = () => {
    return (
        <section id="projects" className="py-20 px-4 max-w-6xl mx-auto">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold mb-12 text-center"
            >
                Projects
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 }}
                        className="group relative bg-secondary/50 rounded-2xl overflow-hidden border border-white/10 hover:border-blue-500/50 transition-all duration-300"
                    >
                        <div className="h-48 bg-gray-800 flex items-center justify-center text-gray-600">
                            {/* Replace with actual image */}
                            <img src={spotify} alt="Spotify UI Clone" />
                        </div>

                        <div className="mt-4 p-6">
                            <h3 className="text-2xl font-bold mb-2 text-white">{project.title}</h3>
                            <p className="text-gray-400 mb-4">{project.description}</p>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.tech.map((t, i) => (
                                    <span key={i} className="px-3 py-1 text-xs rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                                        {t}
                                    </span>
                                ))}
                            </div>

                            <div className="flex gap-4">
                                <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-white hover:text-blue-400 transition-colors">View Live</a>
                                <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-gray-400 hover:text-white transition-colors">GitHub</a>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
