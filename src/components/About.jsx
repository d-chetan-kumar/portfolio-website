import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-20 px-4 max-w-4xl mx-auto">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold mb-8 text-center"
            >
                About Me
            </motion.h2>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-2xl shadow-2xl hover:border-blue-500/30 transition-all text-lg text-gray-300 leading-relaxed"
            >
                <p className="mb-6">
                    I am a passionate Second Year Undergraduate student at Amrita Vishwa Vidyapeetham, currently exploring the depths of Full Stack Development. Based in Chennai, India, I love building things that live on the internet, from simple websites to complex web applications.
                </p>
                <p>
                    My journey in tech is driven by curiosity and a desire to solve real-world problems. Whether it's crafting beautiful user interfaces or architecting efficient backend systems, I'm always eager to learn and grow.
                </p>
            </motion.div>
        </section>
    );
};

export default About;
