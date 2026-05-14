import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaXmark } from 'react-icons/fa6';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Skill', path: '/Skill' },
        { name: 'Projects', path: '/projects' },
        { name: 'Experience', path: '/work-experience' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className="fixed top-0 left-0 w-full z-50 py-4 px-6 md:px-12 flex items-center justify-between bg-slate-900/40 backdrop-blur-md border-b border-white/10">
            {/* Logo */}
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                SANJEET
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-12">
                {navLinks.map((item) => (
                    <Link
                        key={item.name}
                        to={item.path}
                        className="text-white/70 hover:text-white transition-colors duration-300 text-sm font-medium relative group"
                    >
                        {item.name}
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                ))}
            </div>

            {/* Mobile Toggle Button */}
            <div className="md:hidden text-white  z-[60]" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? (
                    <FaXmark className="text-2xl cursor-pointer" />
                ) : (
                    <FaBars className="text-2xl cursor-pointer" />
                )}
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
                        className="fixed top-0 right-0 h-screen w-2/3 bg-slate-900/95 backdrop-blur-xl z-50 p-10 flex flex-col gap-8 md:hidden shadow-2xl"
                    >
                        <div className="mt-20 flex flex-col  gap-6 text-xl">
                            {navLinks.map((l) => (
                                <Link key={l.name} to={l.path} onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white transition-colors">
                                    {l.name}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
