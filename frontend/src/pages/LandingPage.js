import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LogIn, GraduationCap, ArrowRight, BookOpen, Calendar,
    MapPin, Phone, Mail, X, Award, Users, Building2,
    Newspaper, Globe, CheckCircle2
} from 'lucide-react';
import AboutUs from '../components/AboutUs';

const LandingPage = () => {
    const navigate = useNavigate();
    const [activeView, setActiveView] = useState('home'); // 'home', 'about', 'academics', 'campus', 'news', 'contact'

    const NavButton = ({ name, icon: Icon, onClick, isActive, isLogin }) => (
        <button
            onClick={onClick}
            style={{ backgroundColor: isLogin ? '#1A4D2E' : (isActive ? '#D4A017' : '#1E3A8A') }}
            className={`w-full hover:bg-opacity-80 text-white py-4 px-8 rounded-xl font-bold text-sm tracking-[0.2em] shadow-[0_4px_15px_rgba(0,0,0,0.3)] transition-all transform hover:translate-x-2 active:scale-95 flex items-center justify-center gap-3 border border-white/10 ${isActive ? 'ring-2 ring-white/50' : ''}`}
        >
            {Icon && <Icon size={16} />}
            {name}
        </button>
    );

    const ContentWrapper = ({ title, children, onClose }) => (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="w-full max-w-5xl bg-white/10 backdrop-blur-xl rounded-[32px] border border-white/20 overflow-hidden flex flex-col max-h-[80vh] shadow-2xl"
        >
            <div className="p-8 border-b border-white/10 flex justify-between items-center bg-white/5">
                <h2 className="text-3xl font-black text-white tracking-tight uppercase">
                    {title} <span className="text-[#D4A017]">Section</span>
                </h2>
                <button
                    onClick={onClose}
                    className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all hover:rotate-90"
                >
                    <X size={24} />
                </button>
            </div>
            <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
                {children}
            </div>
        </motion.div>
    );

    const AcademicsView = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-white">
            <div className="space-y-6">
                <h3 className="text-2xl font-bold border-l-4 border-[#D4A017] pl-4">Engineering Departments</h3>
                <div className="space-y-4">
                    {[
                        { name: 'Computer Science & Engineering', icon: Globe, desc: 'Focusing on software development, AI, and networking.' },
                        { name: 'Mechanical Engineering', icon: Building2, desc: 'Heavy machinery, thermal systems, and manufacturing.' },
                        { name: 'Civil Engineering', icon: MapPin, desc: 'Infrastructure, urban planning, and structural design.' },
                        { name: 'Electrical & Electronics', icon: Award, desc: 'Power systems, circuit design, and automation.' }
                    ].map((dept, i) => (
                        <div key={i} className="p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                            <div className="flex items-center gap-3 mb-2">
                                <dept.icon size={20} className="text-[#D4A017]" />
                                <h4 className="font-bold">{dept.name}</h4>
                            </div>
                            <p className="text-sm text-white/70">{dept.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className="space-y-6">
                <h3 className="text-2xl font-bold border-l-4 border-[#D4A017] pl-4">Academic Excellence</h3>
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-6 bg-[#1A4D2E]/40 rounded-3xl text-center">
                        <div className="text-4xl font-black mb-2">100%</div>
                        <div className="text-xs uppercase font-bold tracking-widest text-white/60">Curriculum Compliance</div>
                    </div>
                    <div className="p-6 bg-[#1E3A8A]/40 rounded-3xl text-center">
                        <div className="text-4xl font-black mb-2">30+</div>
                        <div className="text-xs uppercase font-bold tracking-widest text-white/60">Expert Faculty</div>
                    </div>
                </div>
                <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
                    <h4 className="font-bold mb-4 flex items-center gap-2">
                        <CheckCircle2 size={18} className="text-green-400" />
                        Infrastructure Highlights
                    </h4>
                    <ul className="text-sm space-y-3 text-white/70">
                        <li>• Modern Smart Classrooms with AV systems</li>
                        <li>• High-perforamnce Computing Labs (600+ Systems)</li>
                        <li>• Central Library with 50,000+ volumes</li>
                        <li>• Advanced Workshops for Mechanical & Civil</li>
                    </ul>
                </div>
            </div>
        </div>
    );

    const CampusLifeView = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-white">
            {[
                { title: 'Student Hostel', img: '/assets/hostel.jpg', desc: 'Secure and comfortable residential facilities within the campus.', icon: Building2 },
                { title: 'Sports & Athletics', img: '/assets/sports.jpg', desc: 'State-of-the-art playground, gymnasium, and indoor sports complex.', icon: Award },
                { title: 'Cultural Events', img: '/assets/culture.jpg', desc: 'Annual fests, technical symposiums, and cultural celebrations.', icon: Users },
                { title: 'Digital Library', img: '/assets/library.jpg', desc: '24/7 access to digital resources, journals, and e-books.', icon: BookOpen },
                { title: 'Cafeteria', img: '/assets/cafe.jpg', desc: 'Hygienic food court serving nutritious meals to students and staff.', icon: Newspaper },
                { title: 'Innovation Lab', img: '/assets/lab.jpg', desc: 'Dedicated space for projects, prototyping, and startup incubation.', icon: Globe }
            ].map((item, i) => (
                <div key={i} className="group relative overflow-hidden rounded-[24px] bg-white/5 border border-white/10 hover:border-[#D4A017]/50 transition-all">
                    <div className="p-8">
                        <div className="w-12 h-12 bg-[#1E3A8A] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <item.icon size={24} />
                        </div>
                        <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                        <p className="text-sm text-white/60 leading-relaxed">{item.desc}</p>
                    </div>
                </div>
            ))}
        </div>
    );

    const NewsView = () => (
        <div className="space-y-6 text-white">
            <div className="flex items-center gap-4 mb-8">
                <Newspaper className="text-[#D4A017]" size={32} />
                <h3 className="text-3xl font-black uppercase tracking-tight">Campus <span className="text-[#D4A017]">Latest</span></h3>
            </div>
            <div className="grid gap-4">
                {[
                    { date: 'MAY 15, 2026', title: 'Admissions Open for Academic Year 2026-27', tag: 'ADMISSION' },
                    { date: 'APR 20, 2026', title: 'Annual Technical Symposium: TECHNOTSAV 2026', tag: 'EVENT' },
                    { date: 'MAR 12, 2026', title: 'Campus Recruitment Drive: 15+ MNCs Visiting', tag: 'PLACEMENT' },
                    { date: 'FEB 05, 2026', title: 'New AI & Machine Learning Lab Inaugurated', tag: 'ACADEMIC' }
                ].map((news, i) => (
                    <div key={i} className="flex flex-col md:flex-row md:items-center gap-6 p-6 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-all cursor-pointer">
                        <div className="min-w-[120px] text-center md:border-r border-white/10 pr-6">
                            <span className="text-xs font-black text-[#D4A017] tracking-widest">{news.date}</span>
                        </div>
                        <div className="flex-1">
                            <h4 className="text-lg font-bold mb-1 hover:text-[#D4A017] transition-colors">{news.title}</h4>
                            <span className="text-[10px] font-black bg-white/10 px-3 py-1 rounded-full text-blue-300 tracking-[0.1em]">{news.tag}</span>
                        </div>
                        <ArrowRight size={20} className="text-white/20 group-hover:text-white transition-colors" />
                    </div>
                ))}
            </div>
        </div>
    );

    const ContactView = () => (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-white">
            <div className="space-y-8">
                <h3 className="text-3xl font-black uppercase tracking-tight mb-8">Get In <span className="text-[#D4A017]">Touch</span></h3>
                <div className="space-y-6">
                    <div className="flex items-start gap-5">
                        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-[#D4A017] border border-white/10">
                            <MapPin size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold mb-1 uppercase tracking-wider text-xs text-white/50">Campus Address</h4>
                            <p className="font-medium text-lg leading-snug">Sanjay Gandhi Nagar, <br />Ballari, Karnataka 583102</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-5">
                        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-[#D4A017] border border-white/10">
                            <Phone size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold mb-1 uppercase tracking-wider text-xs text-white/50">Contact Numbers</h4>
                            <p className="font-medium text-lg">+91 (08392) 242159</p>
                            <p className="font-medium text-lg">+91 98765-43210</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-5">
                        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-[#D4A017] border border-white/10">
                            <Mail size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold mb-1 uppercase tracking-wider text-xs text-white/50">Official Email</h4>
                            <p className="font-medium text-lg">info@sgpballari.edu.in</p>
                            <p className="font-medium text-lg">principal@sgpballari.edu.in</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="bg-white/5 p-8 rounded-[40px] border border-white/10 space-y-6">
                <h4 className="text-xl font-bold mb-4">Send us an Enquiry</h4>
                <div className="space-y-4">
                    <input type="text" placeholder="Full Name" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-[#D4A017]/50" />
                    <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-[#D4A017]/50" />
                    <textarea placeholder="Your Message" rows="4" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-[#D4A017]/50 resize-none"></textarea>
                    <button className="w-full bg-[#1A4D2E] text-white py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-opacity-80 transition-all">Submit Enquiry</button>
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen relative font-['Outfit'] overflow-hidden flex flex-col">
            {/* Full-Screen Background with Overlay (Persistent) */}
            <div
                className="absolute inset-0 z-0 bg-[#0A1F44]"
                style={{
                    backgroundImage: 'url("/assets/campus.jpg")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    filter: activeView === 'home' ? 'blur(8px)' : 'blur(20px) brightness(0.5)',
                    transform: 'scale(1.05)',
                    transition: 'all 0.8s ease'
                }}
            />
            {/* Dark/Green Gradient Overlay */}
            <div className={`absolute inset-0 z-10 bg-gradient-to-br from-[#1A4D2E]/90 via-[#1A4D2E]/40 to-[#0A1F44]/90 transition-opacity duration-700 ${activeView === 'home' ? 'opacity-100' : 'opacity-60'}`} />

            {/* Top Info Bar (Full Width) */}
            <div className="relative z-[1001] w-full bg-[#1A4D2E] text-white py-2 px-8 flex justify-between items-center text-[13px] font-medium tracking-wide border-b border-white/5">
                <div className="flex items-center gap-2">
                    <Phone size={14} />
                    <span>+91 (08392) 242159</span>
                </div>
                <div className="flex items-center gap-2">
                    <MapPin size={14} />
                    <span>Sanjay Gandhi Nagar, Ballari, Karnataka 583102</span>
                </div>
            </div>

            <div className="flex-1 flex relative z-20 overflow-hidden">
                {/* Left-Aligned Vertical Navigation Menu */}
                <aside className="w-96 flex flex-col py-12 px-10 z-30 border-r border-white/10 bg-black/20 backdrop-blur-sm">
                    <div className="flex items-center justify-start gap-5 mb-16 group cursor-pointer" onClick={() => setActiveView('home')}>
                        <div className="w-16 h-16 bg-[#1E3A8A] rounded-2xl flex items-center justify-center text-white shadow-2xl border-2 border-white/20 transform transition-transform group-hover:-rotate-12">
                            <GraduationCap size={36} />
                        </div>
                        <div className="flex flex-col text-left">
                            <span className="text-4xl font-black leading-none uppercase tracking-tighter text-white drop-shadow-2xl transition-all group-hover:text-[#D4A017]">SGP</span>
                            <span className="text-[14px] text-blue-300 font-black uppercase tracking-[0.4em] drop-shadow-lg">Ballari</span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
                        {[
                            { name: 'ABOUT US', view: 'about' },
                            { name: 'ADMISSIONS', action: () => navigate('/admissions') },
                            { name: 'ACADEMICS', view: 'academics' },
                            { name: 'CAMPUS LIFE', view: 'campus' },
                            { name: 'NEWS', view: 'news' },
                            { name: 'CONTACT US', view: 'contact' },
                            { name: 'LOGIN PORTAL', action: () => navigate('/login'), isLogin: true }
                        ].map((btn, idx) => (
                            <NavButton
                                key={idx}
                                name={btn.name}
                                icon={btn.name === 'LOGIN PORTAL' ? LogIn : null}
                                onClick={btn.action || (() => setActiveView(btn.view))}
                                isActive={activeView === btn.view}
                                isLogin={btn.isLogin}
                            />
                        ))}
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1 flex flex-col justify-center items-center text-center px-12 pb-20 relative overflow-hidden">
                    <AnimatePresence mode="wait">
                        {activeView === 'home' ? (
                            <motion.div
                                key="hero"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.05 }}
                                transition={{ duration: 0.8 }}
                                className="max-w-6xl"
                            >
                                <h1 className="text-[60px] lg:text-[100px] font-black leading-[1.1] text-white mb-8 drop-shadow-[0_20px_50px_rgba(0,0,0,0.7)] tracking-[0.02em]">
                                    SANJAY GANDHI POLYTECHNIC <br />
                                    <span className="text-[#D4A017] drop-shadow-[0_5px_15px_rgba(212,160,23,0.4)]">BALLARI</span>
                                </h1>

                                <div className="w-48 h-2.5 bg-[#D4A017] mx-auto mb-10 rounded-full shadow-[0_0_25px_rgba(212,160,23,0.6)]" />

                                <p className="text-3xl md:text-5xl text-white font-bold leading-relaxed drop-shadow-2xl opacity-100 italic tracking-tight uppercase">
                                    Pioneering Technical Excellence Since 1992
                                </p>
                            </motion.div>
                        ) : (
                            <div key="content-container" className="w-full h-full flex items-center justify-center py-10">
                                {activeView === 'about' && (
                                    <ContentWrapper title="About Us" onClose={() => setActiveView('home')}>
                                        <AboutUs isDark={true} />
                                    </ContentWrapper>
                                )}
                                {activeView === 'academics' && (
                                    <ContentWrapper title="Academics" onClose={() => setActiveView('home')}>
                                        <AcademicsView />
                                    </ContentWrapper>
                                )}
                                {activeView === 'campus' && (
                                    <ContentWrapper title="Campus Life" onClose={() => setActiveView('home')}>
                                        <CampusLifeView />
                                    </ContentWrapper>
                                )}
                                {activeView === 'news' && (
                                    <ContentWrapper title="Latest News" onClose={() => setActiveView('home')}>
                                        <NewsView />
                                    </ContentWrapper>
                                )}
                                {activeView === 'contact' && (
                                    <ContentWrapper title="Contact Us" onClose={() => setActiveView('home')}>
                                        <ContactView />
                                    </ContentWrapper>
                                )}
                            </div>
                        )}
                    </AnimatePresence>
                </main>
            </div>

            {/* Scrolling Marquee */}
            <div className="fixed bottom-0 left-0 right-0 z-[1000] bg-[#1A4D2E] shadow-[0_-10px_40px_rgba(0,0,0,0.5)] border-t border-white/10">
                <div className="overflow-hidden py-4 whitespace-nowrap">
                    <div className="flex animate-marquee-bottom">
                        {[...Array(10)].map((_, i) => (
                            <div key={i} className="flex items-center mx-12">
                                <span className="text-xl md:text-2xl font-black text-white uppercase tracking-[0.2em] flex items-center gap-8">
                                    SANJAY GANDHI POLYTECHNIC, BALLARI
                                    <div className="w-3 h-3 rounded-full bg-blue-300 shadow-[0_0_10px_rgba(147,197,253,0.5)]" />
                                    EMPOWERING TECHNICAL SKILLS SINCE 1992
                                    <div className="w-3 h-3 rounded-full bg-blue-300 shadow-[0_0_10px_rgba(147,197,253,0.5)]" />
                                    ADMISSIONS OPEN FOR 2026-27
                                    <div className="w-3 h-3 rounded-full bg-blue-300 shadow-[0_0_10px_rgba(147,197,253,0.5)]" />
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style jsx>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(212, 160, 23, 0.3);
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(212, 160, 23, 0.5);
                }
            `}</style>
        </div>
    );
};

export default LandingPage;

