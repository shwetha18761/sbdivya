import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Calendar, BookOpen, GraduationCap, X, Check, ArrowLeft } from 'lucide-react';

const AdmissionsPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-['Inter'] relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>

            <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => navigate('/')}
                className="absolute top-6 left-6 z-20 flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md text-slate-600 hover:text-slate-900 transition-colors"
            >
                <ArrowLeft size={20} />
                <span className="font-bold text-sm">Back to Home</span>
            </motion.button>

            <motion.button
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => navigate('/login')}
                className="absolute top-6 right-6 z-20 flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors font-black text-sm"
            >
                LOGIN TO PORTAL
            </motion.button>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-[595px] bg-[#e0f2fe] rounded-lg shadow-2xl overflow-hidden relative flex flex-col min-h-[800px]"
            >
                {/* Header */}
                <div className="p-10 text-center z-10">
                    <h1 className="font-['Outfit'] text-4xl font-extrabold text-slate-900 uppercase tracking-tighter leading-tight">
                        Diploma (Polytechnic)<br />Admissions 2026
                    </h1>
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col px-10 pb-16 gap-8 z-10">
                    {/* Admission Open Section */}
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="flex-1 bg-[#059669] text-white rounded-[32px] p-10 flex flex-col justify-center items-center text-center shadow-[0_20px_40px_rgba(5,150,105,0.2)]"
                    >
                        <div className="flex gap-6 mb-6">
                            <div className="w-[70px] h-[70px] bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                                <GraduationCap size={36} strokeWidth={2} />
                            </div>
                            <div className="w-[70px] h-[70px] bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                                <BookOpen size={36} strokeWidth={2} />
                            </div>
                            <div className="w-[70px] h-[70px] bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                                <Calendar size={36} strokeWidth={2} />
                            </div>
                        </div>
                        <h2 className="font-['Outfit'] text-3xl font-extrabold uppercase tracking-wide mb-2">
                            Admission Open
                        </h2>
                        <div className="text-xl font-semibold opacity-95 bg-white/15 px-6 py-2 rounded-full mt-4">
                            Opening Time – Mostly May or June
                        </div>
                    </motion.div>

                    {/* Admission Closed Section */}
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="flex-1 bg-[#dc2626] text-white rounded-[32px] p-10 flex flex-col justify-center items-center text-center shadow-[0_20px_40px_rgba(220,38,38,0.2)]"
                    >
                        <div className="flex gap-6 mb-6">
                            <div className="w-[70px] h-[70px] bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                                <X size={36} strokeWidth={2} />
                            </div>
                            <div className="w-[70px] h-[70px] bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                                <Calendar size={36} strokeWidth={2} />
                            </div>
                        </div>
                        <h2 className="font-['Outfit'] text-3xl font-extrabold uppercase tracking-wide mb-2">
                            Admission Closed
                        </h2>
                        <div className="text-xl font-semibold opacity-95 bg-white/15 px-6 py-2 rounded-full mt-4">
                            Closing Time – Usually July or August
                        </div>
                    </motion.div>
                </div>

                {/* Footer */}
                <div className="p-6 text-center text-sm font-bold text-slate-500 opacity-60 z-10">
                    GOVERNMENT POLYTECHNIC ADMISSION PORTAL 2026
                </div>
            </motion.div>
        </div>
    );
};

export default AdmissionsPage;
