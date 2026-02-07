import React from 'react';
import { motion } from 'framer-motion';
import { FaCertificate } from 'react-icons/fa';

const certifications = [
    {
        name: 'IBM Generative AI in Action',
        issuer: 'IBM',
        date: '2026',
        link: 'https://www.credly.com/badges/aa044db7-a89e-4763-88d3-3fb4a6758b52/public_url' // Add actual credential link
    },
    // Add more certifications
];

const Certifications = () => {
    return (
        <section id="certifications" className="py-20 px-4 max-w-6xl mx-auto">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold mb-12 text-center"
            >
                Certifications
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {certifications.map((cert, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.03 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-secondary/30 border border-white/5 p-6 rounded-xl hover:border-blue-500/30 transition-all flex items-start gap-4"
                    >
                        <div className="p-3 bg-blue-500/10 rounded-lg text-blue-400">
                            <FaCertificate size={24} />
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-white mb-1">{cert.name}</h3>
                            <p className="text-gray-400 text-sm mb-2">{cert.issuer} • {cert.date}</p>
                            {cert.link && (
                                <a href={cert.link} target="_blank" rel="noopener noreferrer" className="text-blue-400 text-sm hover:underline">
                                    View Credential
                                </a>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Certifications;
