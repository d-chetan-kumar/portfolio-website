import React from 'react';
import { motion } from 'framer-motion';
import ChetanImage from '../assets/profile.jpeg';

const Hero = () => {
    return (
        <section className="min-h-screen flex flex-col justify-center items-center text-center px-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="mb-8"
            >
                <div className="w-48 h-48 rounded-full bg-gradient-to-tr from-emerald-500 to-indigo-600 p-1">
                    <div className="w-full h-full rounded-full bg-gray-900 overflow-hidden flex items-center justify-center">
                        <img src={ChetanImage} alt="Chetan" className="w-full h-full object-cover" />
                    </div>
                </div>
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="text-5xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-indigo-500"
            >
                D. Chetan Kumar
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="text-xl md:text-2xl text-gray-300 mb-2"
            >
                Full-Stack Developer | Problem Solver
            </motion.p>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="text-md text-gray-400 mb-8"
            >
                Second Year Undergraduate @ Amrita Vishwa Vidyapeetham
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="flex gap-4"
            >
                <a href="#projects" className="px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all">
                    View Projects
                </a>
                <a href="#contact" className="px-8 py-3 rounded-full border border-blue-600 text-blue-400 hover:bg-blue-600/10 font-semibold transition-all">
                    Contact Me
                </a>
            </motion.div>
        </section>
    );
};

export default Hero;
