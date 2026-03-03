import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, GraduationCap } from 'lucide-react';
import AboutUs from '../components/AboutUs';

const PublicAboutPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen relative bg-slate-900 font-['Outfit'] overflow-hidden">
            {/* Full-Screen Background Image */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-[30s]"
                style={{
                    backgroundImage: 'url("/assets/campus.jpg")',
                    filter: 'brightness(0.4) blur(8px)',
                    transform: 'scale(1.1)'
                }}
            />

            {/* Visual Overlays */}
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/70 via-transparent to-black/80" />

            <div className="relative z-20 max-w-7xl mx-auto px-6 py-8">
                {/* Navigation */}
                <nav className="flex items-center justify-between mb-16">
                    <motion.button
                        whileHover={{ scale: 1.05, x: -5 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/')}
                        className="flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-xl text-white border border-white/20 px-6 py-3 rounded-2xl text-sm font-bold transition-all"
                    >
                        <ArrowLeft size={18} />
                        BACK TO PORTAL
                    </motion.button>

                    <div className="flex items-center gap-8">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                                <GraduationCap size={28} />
                            </div>
                            <div className="hidden sm:block">
                                <span className="text-xl font-black tracking-tight text-white block leading-none">SGP BALLARI</span>
                                <span className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">Institutional Profile</span>
                            </div>
                        </div>

                        <button
                            onClick={() => navigate('/login')}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl text-sm font-black transition-all active:scale-95 shadow-lg shadow-blue-600/20"
                        >
                            LOGIN TO PORTAL
                        </button>
                    </div>
                </nav>

                {/* Hero Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-5xl md:text-7xl font-black text-white select-none tracking-tighter mb-6 leading-tight">
                        ABOUT <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">SGP BALLARI</span>
                    </h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto font-medium leading-relaxed">
                        Our journey of excellence, vision for the future, and commitment to shaping world-class technical talent since 1992.
                    </p>
                </motion.div>

                {/* Main Content Area */}
                <div className="bg-white/5 backdrop-blur-md rounded-[48px] border border-white/10 overflow-hidden mb-16 p-8 md:p-16">
                    <AboutUs isDark={true} />
                </div>

                {/* Footer */}
                <footer className="pt-12 border-t border-white/5 text-center">
                    <p className="text-xs font-black text-white/30 uppercase tracking-[0.2em]">
                        © 2026 SANJAY GANDHI POLYTECHNIC BALLARI. ALL RIGHTS RESERVED.
                    </p>
                </footer>
            </div>
        </div>
    );
};

export default PublicAboutPage;

