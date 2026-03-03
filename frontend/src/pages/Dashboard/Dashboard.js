import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import DepartmentsManager from '../../components/DepartmentsManager';
import FacultyManager from '../../components/FacultyManager';
import StudentsManager from '../../components/StudentsManager';
import HODManager from '../../components/HODManager';
import AttendanceManager from '../../components/AttendanceManager';
import StudentProfile from '../../components/StudentProfile';
import NotificationCenter from '../../components/NotificationCenter';
import NoticeBoard from '../../components/NoticeBoard';
import MarksManager from '../../components/MarksManager';
import PlacementManager from '../../components/PlacementManager';
import FeeManager from '../../components/FeeManager';
import {
    LogOut, LayoutDashboard, Info, BookOpen, UserPlus,
    Building2, Users, UserRound, Briefcase, Bell,
    Image, FileText, BarChart3, Calendar, UserCheck, ChevronRight,
    GraduationCap, Search, Settings, Command, DollarSign
} from 'lucide-react';
import AboutUs from '../../components/AboutUs';
import StudyMaterial from '../../components/StudyMaterial';
import AcademicsManager from '../../components/AcademicsManager';


const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
    <motion.div
        whileHover={{ x: 5 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.875rem',
            padding: '0.875rem 1.25rem',
            borderRadius: '16px',
            backgroundColor: active ? '#f1f5f9' : 'transparent',
            color: active ? '#0f172a' : '#64748b',
            fontWeight: active ? '800' : '600',
            cursor: 'pointer',
            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            marginBottom: '0.35rem',
            fontSize: '0.9rem',
            border: active ? '1px solid rgba(0,0,0,0.05)' : '1px solid transparent'
        }}
    >
        <Icon size={18} strokeWidth={active ? 2.5 : 2} style={{ opacity: active ? 1 : 0.7 }} />
        <span>{label}</span>
        {active && (
            <motion.div
                layoutId="activeIndicator"
                style={{ marginLeft: 'auto', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#3b82f6' }}
            />
        )}
    </motion.div>
);

const Dashboard = () => {
    const { role } = useParams();
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [activeSection, setActiveSection] = useState('about');

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const sectionsByRole = {
        admin: [
            { id: 'about', label: 'Institutional Profile', icon: Info },
            { id: 'departments', label: 'Faculty Departments', icon: Building2 },
            { id: 'hods', label: 'Department Heads', icon: UserCheck },
            { id: 'faculty', label: 'Teaching Faculty', icon: UserRound },
            { id: 'placements', label: 'Placement Cell', icon: Briefcase },
            { id: 'fees', label: 'Fee Management', icon: DollarSign },
            { id: 'notice', label: 'Official Notices', icon: Bell },
        ],
        faculty: [
            { id: 'about', label: 'Institutional Profile', icon: Info },
            { id: 'academics', label: 'Academic Planning', icon: BookOpen },
            { id: 'students', label: 'Student Directory', icon: Users },
            { id: 'attendance', label: 'Register Attendance', icon: Calendar },
            { id: 'marks', label: 'Internal Assessment', icon: BarChart3 },
            { id: 'study', label: 'Study Material', icon: FileText },
            { id: 'notice', label: 'Announcements', icon: Bell },
        ],
        student: [
            { id: 'details', label: 'My Academic Profile', icon: UserRound },
            { id: 'about', label: 'Institution Info', icon: Info },
            { id: 'academics', label: 'Course Content', icon: BookOpen },
            { id: 'marks', label: 'Grade Sheet', icon: BarChart3 },
            { id: 'attendance', label: 'Attendance Log', icon: Calendar },
            { id: 'placements', label: 'Placement Cell', icon: Briefcase },
            { id: 'fees', label: 'Fee Summary', icon: DollarSign },
            { id: 'study', label: 'Learning Resources', icon: FileText },
            { id: 'notice', label: 'Portal Alerts', icon: Bell },
        ],
        hod: [
            { id: 'about', label: 'Institutional Profile', icon: Info },
            { id: 'faculty', label: 'Department Faculty', icon: UserRound },
            { id: 'students', label: 'Student Registry', icon: Users },
            { id: 'attendance', label: 'Attendance Audit', icon: Calendar },
            { id: 'marks', label: 'Marks Overview', icon: BarChart3 },
            { id: 'placements', label: 'Placement Cell', icon: Briefcase },
            { id: 'fees', label: 'Fee Overview', icon: DollarSign },
            { id: 'notice', label: 'Notices', icon: Bell },
        ],
        placement: [
            { id: 'about', label: 'Institutional Profile', icon: Info },
            { id: 'placements', label: 'Placement Cell', icon: Briefcase },
            { id: 'students', label: 'Student Directory', icon: Users },
            { id: 'notice', label: 'Official Notices', icon: Bell },
        ]
    };

    const sections = sectionsByRole[role] || [];
    const currentSectionData = sections.find(s => s.id === activeSection);

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: "'Outfit', sans-serif" }}>

            {/* Sidebar */}
            <aside style={{
                width: '300px',
                backgroundColor: 'white',
                borderRight: '1px solid rgba(0,0,0,0.05)',
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                position: 'fixed',
                height: '100vh',
                zIndex: 50
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', padding: '1rem', marginBottom: '2.5rem' }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 8px 16px rgba(59, 130, 246, 0.2)'
                    }}>
                        <GraduationCap color="white" size={20} />
                    </div>
                    <div>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: '900', color: '#0f172a', letterSpacing: '-0.02em', lineHeight: '1' }}>SGP BALLARI</h2>
                        <span style={{ fontSize: '0.6rem', fontWeight: '800', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Academic V3.0</span>
                    </div>
                </div>

                <div style={{ flex: 1, overflowY: 'auto', paddingRight: '0.5rem' }}>

                    <div style={{ margin: '2rem 1rem 1rem', fontSize: '0.65rem', fontWeight: '900', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.15em' }}>
                        Administration
                    </div>

                    {sections.map(section => (
                        <SidebarItem
                            key={section.id}
                            icon={section.icon}
                            label={section.label}
                            active={activeSection === section.id}
                            onClick={() => setActiveSection(section.id)}
                        />
                    ))}
                </div>

                <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '1.5rem', marginTop: '1.5rem' }}>
                    <motion.button
                        whileHover={{ backgroundColor: '#fef2f2', color: '#dc2626' }}
                        onClick={handleLogout}
                        style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '1rem 1.25rem',
                            borderRadius: '16px',
                            color: '#64748b',
                            backgroundColor: 'transparent',
                            border: 'none',
                            fontWeight: '700',
                            cursor: 'pointer',
                            fontSize: '0.9rem',
                            transition: 'all 0.2s'
                        }}
                    >
                        <LogOut size={18} />
                        Terminate Session
                    </motion.button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main style={{ flex: 1, marginLeft: '300px', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

                {/* Modern Header */}
                <header style={{
                    padding: '1.25rem 3rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    backdropFilter: 'blur(20px)',
                    borderBottom: '1px solid rgba(0,0,0,0.05)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    position: 'sticky',
                    top: 0,
                    zIndex: 40
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.25rem', background: '#f8fafc', borderRadius: '12px', border: '1px solid #f1f5f9', color: '#64748b', fontSize: '0.85rem' }}>
                            <Command size={14} />
                            <span style={{ fontWeight: '700' }}>/{role}</span>
                            <ChevronRight size={12} />
                            <span style={{ fontWeight: '800', color: '#0f172a' }}>{activeSection}</span>
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                        <div style={{ position: 'relative' }}>
                            <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}>
                                <Search size={16} />
                            </div>
                            <input
                                type="text"
                                placeholder="Search portal..."
                                style={{ padding: '0.6rem 1rem 0.6rem 2.75rem', borderRadius: '12px', border: '1px solid #f1f5f9', background: '#f8fafc', fontSize: '0.875rem', width: '240px', outline: 'none', fontWeight: '600' }}
                            />
                        </div>

                        <div style={{ width: '1px', height: '24px', backgroundColor: '#f1f5f9' }} />

                        <NotificationCenter currentUser={user?.name} role={role} />

                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ textAlign: 'right' }}>
                                <p style={{ fontSize: '0.9rem', fontWeight: '900', color: '#0f172a', lineHeight: '1.2' }}>{user?.name || 'Academic User'}</p>
                                <span style={{ fontSize: '0.65rem', fontWeight: '800', color: '#3b82f6', textTransform: 'uppercase' }}>{role}</span>
                            </div>
                            <div style={{
                                width: '44px',
                                height: '44px',
                                borderRadius: '14px',
                                background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                                fontWeight: '900',
                                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)'
                            }}>
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content Body */}
                <div style={{ padding: '3rem', flex: 1 }}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeSection}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            <div>
                                {activeSection === 'departments' ? <DepartmentsManager /> :
                                    activeSection === 'faculty' ? <FacultyManager user={user} role={role} /> :
                                        activeSection === 'students' ? <StudentsManager user={user} role={role} /> :
                                            activeSection === 'details' ? <StudentProfile user={user} /> :
                                                activeSection === 'hods' ? <HODManager user={user} role={role} /> :
                                                    activeSection === 'attendance' ? <AttendanceManager user={user} role={role} /> :
                                                        activeSection === 'notice' ? <NoticeBoard user={user} role={role} /> :
                                                            activeSection === 'about' ? <AboutUs /> :
                                                                activeSection === 'study' ? <StudyMaterial user={user} role={role} /> :
                                                                    activeSection === 'marks' ? <MarksManager user={user} role={role} /> :
                                                                        activeSection === 'academics' ? <AcademicsManager user={user} role={role} /> :
                                                                            activeSection === 'placements' ? <PlacementManager user={user} role={role} /> :
                                                                                activeSection === 'fees' ? <FeeManager user={user} role={role} /> :
                                                                                    currentSectionData ? (
                                                                                        <div style={{ textAlign: 'center', padding: '10rem 0' }}>
                                                                                            <div style={{ width: '80px', height: '80px', background: '#f1f5f9', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem', color: '#94a3b8' }}>
                                                                                                <currentSectionData.icon size={32} />
                                                                                            </div>
                                                                                            <h2 style={{ fontSize: '1.5rem', fontWeight: '900', color: '#0f172a' }}>{currentSectionData?.label}</h2>
                                                                                            <p style={{ color: '#64748b', fontWeight: '500', marginTop: '0.5rem' }}>This secure management module is under maintenance.</p>
                                                                                            <button onClick={() => setActiveSection('about')} style={{ marginTop: '2.5rem', background: '#3b82f6', color: 'white', border: 'none', padding: '0.875rem 2rem', borderRadius: '16px', fontWeight: '800', cursor: 'pointer' }}>Return to Overview</button>
                                                                                        </div>
                                                                                    ) : (
                                                                                        <div style={{ textAlign: 'center', padding: '10rem 0' }}>
                                                                                            <h2 style={{ fontSize: '1.5rem', fontWeight: '900', color: '#0f172a' }}>Module Not Found</h2>
                                                                                            <p style={{ color: '#64748b', fontWeight: '500', marginTop: '0.5rem' }}>The requested section is unavailable.</p>
                                                                                            <button onClick={() => setActiveSection('about')} style={{ marginTop: '2.5rem', background: '#3b82f6', color: 'white', border: 'none', padding: '0.875rem 2rem', borderRadius: '16px', fontWeight: '800', cursor: 'pointer' }}>Return to Home</button>
                                                                                        </div>
                                                                                    )}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;

