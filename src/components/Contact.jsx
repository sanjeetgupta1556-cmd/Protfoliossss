import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaTwitter, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form Submitted:', formData);
        alert("Message sent successfully! (Demo only)");
    };

    return (
        <section id="contact" className="py-24 bg-[#111111] text-white relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[100px] -z-10"></div>

            <div className="container mx-auto px-6 max-w-5xl">

                {/* Section Header */}
                <div className="flex flex-col items-center text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold mb-4 !text-white"
                    >
                        Get in <span className="text-purple-500">Touch</span>
                    </motion.h2>
                    <p className="text-gray-400 max-w-xl text-center">
                        I'm currently available for freelance work or full-time opportunities. Drop me a message!
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                    {/* --- LEFT SIDE: Contact Info --- */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div>
                            <h3 className="text-2xl font-bold mb-6">Let's talk about everything!</h3>
                            <p className="text-gray-400 leading-relaxed">
                                Don't like forms? Send me an email directly or connect on social media.
                            </p>
                        </div>

                        {/* Contact Details */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-4 p-4 bg-[#1a1a1a] rounded-xl border border-white/5">
                                <div className="p-3 bg-purple-500/10 rounded-lg text-purple-500">
                                    <FaEnvelope size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Email</p>
                                    <p className="font-medium">hello@example.com</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 p-4 bg-[#1a1a1a] rounded-xl border border-white/5">
                                <div className="p-3 bg-purple-500/10 rounded-lg text-purple-500">
                                    <FaPhone size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Phone</p>
                                    <p className="font-medium">+1 (555) 123-4567</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 p-4 bg-[#1a1a1a] rounded-xl border border-white/5">
                                <div className="p-3 bg-purple-500/10 rounded-lg text-purple-500">
                                    <FaMapMarkerAlt size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Location</p>
                                    <p className="font-medium">New York, USA</p>
                                </div>
                            </div>
                        </div>

                        {/* Social Icons */}
                        <div className="flex gap-4 pt-4">
                            <a href="#" className="p-3 bg-white/5 rounded-lg hover:bg-white/10 hover:text-purple-400 transition-colors border border-white/5">
                                <FaGithub size={20} />
                            </a>
                            <a href="#" className="p-3 bg-white/5 rounded-lg hover:bg-white/10 hover:text-purple-400 transition-colors border border-white/5">
                                <FaLinkedin size={20} />
                            </a>
                            <a href="#" className="p-3 bg-white/5 rounded-lg hover:bg-white/10 hover:text-purple-400 transition-colors border border-white/5">
                                <FaTwitter size={20} />
                            </a>
                        </div>
                    </motion.div>

                    {/* --- RIGHT SIDE: Contact Form --- */}
                    <motion.form
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        onSubmit={handleSubmit}
                        className="bg-[#1a1a1a] p-8 rounded-2xl border border-white/5 shadow-xl"
                    >
                        <h3 className="text-xl font-bold mb-6">Send a Message</h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Your Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full bg-[#111111] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                                    placeholder="John Doe"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-[#111111] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Message</label>
                                <textarea
                                    name="message"
                                    required
                                    rows="5"
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full bg-[#111111] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none"
                                    placeholder="Tell me about your project..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02]"
                            >
                                Send Message <FaPaperPlane size={18} />
                            </button>
                        </div>
                    </motion.form>

                </div>
            </div>
        </section>
    );
};

export default Contact;