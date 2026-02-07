import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';

const Contact = () => {
    return (
        <section id="contact" className="py-20 px-4 max-w-4xl mx-auto text-center">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold mb-8"
            >
                Let's Connect
            </motion.h2>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-gray-400 mb-12 text-lg"
            >
                Feel free to reach out for collaborations or just a friendly hello!
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex flex-col md:flex-row justify-center items-center gap-8 mb-20"
            >
                <a
                    href="mailto:darapureddichetankumar@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"   
                    className="flex items-center gap-3 px-6 py-4 bg-secondary/50 rounded-xl hover:bg-secondary hover:scale-105 transition-all w-full md:w-auto justify-center"
                >
                    <FaEnvelope className="text-blue-400 text-xl" />
                    <span className="text-white font-medium">darapureddichetankumar@gmail.com</span>
                </a>

                <a
                    href="https://www.linkedin.com/in/darapureddi-chetan-kumar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-6 py-4 bg-secondary/50 rounded-xl hover:bg-secondary hover:scale-105 transition-all w-full md:w-auto justify-center"
                >
                    <FaLinkedin className="text-blue-600 text-xl" />
                    <span className="text-white font-medium">LinkedIn</span>
                </a>

                <a
                    href="https://github.com/d-chetan-kumar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-6 py-4 bg-secondary/50 rounded-xl hover:bg-secondary hover:scale-105 transition-all w-full md:w-auto justify-center"
                >
                    <FaGithub className="text-white text-xl" />
                    <span className="text-white font-medium">GitHub</span>
                </a>
            </motion.div>

            <footer className="text-gray-600 border-t border-white/5 pt-8">
                <p>© 2024 D. Chetan Kumar. Built with React.js & Tailwind CSS.</p>
            </footer>
        </section>  
    );
};

export default Contact;
