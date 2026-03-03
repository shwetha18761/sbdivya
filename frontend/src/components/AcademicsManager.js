import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Calendar,
    BookOpen,
    Clock,
    UserPlus,
    ClipboardCheck,
    BarChart3,
    ArrowLeft,
    CheckCircle2,
    Settings,
    FileText,
    Activity,
    AlertCircle
} from 'lucide-react';
import AcademicCalendar from './AcademicCalendar';
import CourseManagementWorkspace from './CourseManagementWorkspace';
import TimetableWorkspace from './TimetableWorkspace';
import ExaminationPlanning from './ExaminationPlanning';
import StudentEnrollment from './StudentEnrollment';
import PerformanceMonitor from './PerformanceMonitor';

const AcademicModule = ({ icon: Icon, title, description, items, onClick }) => (
    <motion.div
        whileHover={{ y: -8, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.05), 0 10px 10px -5px rgba(0,0,0,0.02)' }}
        onClick={onClick}
        style={{
            background: 'white',
            padding: '2rem',
            borderRadius: '24px',
            border: '1px solid rgba(0,0,0,0.03)',
            transition: 'all 0.3s ease',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            cursor: 'pointer'
        }}
    >
        <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '16px',
            background: '#f8fafc',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#3b82f6',
            border: '1px solid #f1f5f9'
        }}>
            <Icon size={26} />
        </div>

        <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0f172a', marginBottom: '0.5rem' }}>{title}</h3>
            <p style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: '500', lineHeight: '1.5' }}>
                {description}
            </p>
        </div>
    </motion.div>
);

const FeatureWorkspace = ({ title, moduleTitle, onBack }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        style={{ width: '100%' }}
    >
        <button
            onClick={onBack}
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'none',
                border: 'none',
                color: '#64748b',
                fontWeight: '700',
                cursor: 'pointer',
                marginBottom: '2rem',
                padding: '0.5rem 0',
                fontSize: '0.9rem'
            }}
        >
            <ArrowLeft size={18} />
            Back to {moduleTitle}
        </button>

        <div style={{
            background: 'white',
            borderRadius: '32px',
            padding: '3rem',
            border: '2px border-style: solid rgba(59, 130, 246, 0.1)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.02)'
        }}>
            <div style={{ marginBottom: '3rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: '900', color: '#3b82f6', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Management Workspace</span>
                <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#0f172a', letterSpacing: '-0.02em', marginTop: '0.5rem' }}>{title}</h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                {[
                    { icon: Settings, label: 'Configure Rule', desc: 'Set operational parameters' },
                    { icon: FileText, label: 'Data Registry', desc: 'View existing records' },
                    { icon: Activity, label: 'Live Status', desc: 'Current active metrics' }
                ].map((action, idx) => (
                    <motion.div
                        key={idx}
                        whileHover={{ y: -5 }}
                        style={{
                            padding: '2rem',
                            background: '#f8fafc',
                            borderRadius: '24px',
                            border: '1px solid #f1f5f9',
                            cursor: 'pointer'
                        }}
                    >
                        <action.icon size={24} color="#3b82f6" style={{ marginBottom: '1.25rem' }} />
                        <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0f172a', marginBottom: '0.5rem' }}>{action.label}</h4>
                        <p style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600' }}>{action.desc}</p>
                    </motion.div>
                ))}
            </div>

            <div style={{ marginTop: '3rem', padding: '2rem', background: '#fff7ed', borderRadius: '24px', border: '1px solid #ffedd5', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <AlertCircle color="#f97316" size={24} style={{ marginTop: '0.2rem' }} />
                <div>
                    <h5 style={{ fontSize: '1rem', fontWeight: '800', color: '#9a3412', marginBottom: '0.5rem' }}>Configuration Notice</h5>
                    <p style={{ fontSize: '0.9rem', color: '#c2410c', fontWeight: '600', lineHeight: '1.6' }}>
                        You are currently in the live configuration environment for <strong>{title}</strong>.
                        Any modifications made will affect the data structures across the enterprise portal instantly.
                        Please ensure all inputs are verified according to the institutional protocols.
                    </p>
                </div>
            </div>
        </div>
    </motion.div>
);

const DetailView = ({ module, onBack, onFeatureClick }) => (
    <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        style={{ width: '100%' }}
    >
        <button
            onClick={onBack}
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'none',
                border: 'none',
                color: '#64748b',
                fontWeight: '700',
                cursor: 'pointer',
                marginBottom: '2rem',
                padding: '0.5rem 0',
                fontSize: '0.9rem'
            }}
        >
            <ArrowLeft size={18} />
            Back to Planning Overview
        </button>

        <div style={{
            background: 'white',
            borderRadius: '32px',
            padding: '3rem',
            border: '1px solid rgba(0,0,0,0.05)',
            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.01), 0 2px 4px -1px rgba(0,0,0,0.006)'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2.5rem' }}>
                <div style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '20px',
                    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white'
                }}>
                    <module.icon size={32} />
                </div>
                <div>
                    <h2 style={{ fontSize: '2rem', fontWeight: '900', color: '#0f172a', letterSpacing: '-0.02em' }}>{module.title}</h2>
                    <p style={{ color: '#64748b', fontWeight: '600' }}>Module Configuration & Rules</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                <div style={{ background: '#f8fafc', padding: '2rem', borderRadius: '24px', border: '1px solid #f1f5f9' }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: '800', color: '#0f172a', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <CheckCircle2 size={18} color="#3b82f6" />
                        Key Features
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {module.details.map((detail, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ x: 5, background: '#f1f5f9' }}
                                onClick={() => onFeatureClick(detail)}
                                style={{
                                    padding: '1.25rem',
                                    background: 'white',
                                    borderRadius: '16px',
                                    border: '1px solid rgba(0,0,0,0.03)',
                                    fontSize: '0.95rem',
                                    color: '#1e293b',
                                    fontWeight: '700',
                                    boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}
                            >
                                {detail}
                                <ArrowLeft size={16} color="#3b82f6" style={{ transform: 'rotate(180deg)', opacity: 0.6 }} />
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div style={{ padding: '1rem' }}>
                    <h4 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0f172a', marginBottom: '1rem' }}>Status</h4>
                    <p style={{ color: '#64748b', lineHeight: '1.6', fontWeight: '500' }}>
                        The <strong>{module.title}</strong> module is currently active. Click on any feature to manage its individual data and rules.
                    </p>
                    <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#3b82f6', borderRadius: '20px', color: 'white' }}>
                        <h5 style={{ fontWeight: '800', marginBottom: '0.5rem' }}>Interactive Mode</h5>
                        <p style={{ fontSize: '0.85rem', opacity: 0.9, lineHeight: '1.5', fontWeight: '500' }}>
                            You can now drill down into each sub-module for fine-grained control over institutional planning.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </motion.div>
);

const AcademicsManager = ({ user, role }) => {
    const [selectedModule, setSelectedModule] = useState(null);
    const [selectedFeature, setSelectedFeature] = useState(null);

    const modules = [
        {
            id: 'calendar',
            icon: Calendar,
            title: "Academic Calendar",
            description: "Master schedule for semesters, holidays, and key events.",
            items: ["Semester Dates", "Holiday List", "Exam Schedule", "Event Timeline"],
            details: [
                "Semester start and end dates",
                "Official Holiday listing",
                "Working days calculation",
                "Internal and semester examination dates",
                "Academic events and guest lectures"
            ]
        },
        {
            id: 'course',
            icon: BookOpen,
            title: "Course Management",
            description: "Manage programs, departments, and subject allocations.",
            items: ["Program Details", "Department Registry", "Subject Credits", "Syllabus Status"],
            details: [
                "Courses and programs offered",
                "Departments and branches",
                "Semester-wise subjects",
                "Subject codes and credits"
            ]
        },
        {
            id: 'timetable',
            icon: Clock,
            title: "Timetable Management",
            description: "Resource allocation for classes, labs, and faculty.",
            items: ["Class Schedule", "Lab Allocation", "Faculty Load", "Room Availability"],
            details: [
                "Class timetable",
                "Lab timetable",
                "Faculty allocation",
                "Room and lab allocation",
                "Period timings"
            ]
        },
        {
            id: 'enrollment',
            icon: UserPlus,
            title: "Student Enrollment",
            description: "Admission processing and academic registration flows.",
            items: ["New Admissions", "Subject Registration", "Section Mapping", "Roll Generation"],
            details: [
                "Student admission details",
                "Course and subject registration",
                "Section and batch allocation",
                "Roll number generation"
            ]
        },
        {
            id: 'exams',
            icon: ClipboardCheck,
            title: "Examination Planning",
            description: "Coordinating internal and semester examinations.",
            items: ["Exam Timetable", "Hall Tickets", "Seating Plans", "Invigilation"],
            details: [
                "Internal exam schedule",
                "Semester exam schedule",
                "Hall ticket generation",
                "Seating arrangement",
                "Invigilator assignment"
            ]
        },
        {
            id: 'performance',
            icon: BarChart3,
            title: "Performance Monitoring",
            description: "Track student progress through marks and attendance.",
            items: ["Mark Entry", "Attendance Audit", "Progress Reports", "Result Analysis"],
            details: [
                "Internal marks",
                "Semester exam marks",
                "Attendance percentage",
                "Pass/fail status",
                "Student progress reports"
            ]
        }
    ];

    // Filter modules based on role
    const getVisibleModules = () => {
        if (!role || role === 'admin' || role === 'hod') return modules;
        if (role === 'faculty') return modules.filter(m => ['calendar', 'timetable', 'course'].includes(m.id));
        if (role === 'student') return modules.filter(m => ['calendar', 'timetable'].includes(m.id));
        return [];
    };

    const visibleModules = getVisibleModules();

    return (
        <div style={{ maxWidth: '1200px' }}>
            <AnimatePresence mode="wait">
                {selectedFeature ? (
                    <FeatureWorkspace
                        key="feature"
                        title={selectedFeature}
                        moduleTitle={selectedModule.title}
                        onBack={() => setSelectedFeature(null)}
                    />
                ) : selectedModule ? (
                    selectedModule.id === 'calendar' ? (
                        <AcademicCalendar
                            key="calendar-view"
                            onBack={() => setSelectedModule(null)}
                        />
                    ) : selectedModule.id === 'course' ? (
                        <CourseManagementWorkspace
                            key="course-view"
                            onBack={() => setSelectedModule(null)}
                            role={role}
                        />
                    ) : selectedModule.id === 'timetable' ? (
                        <TimetableWorkspace
                            key="timetable-view"
                            onBack={() => setSelectedModule(null)}
                            role={role}
                        />
                    ) : selectedModule.id === 'exams' ? (
                        <ExaminationPlanning
                            key="exams-view"
                            onBack={() => setSelectedModule(null)}
                        />
                    ) : selectedModule.id === 'enrollment' ? (
                        <StudentEnrollment
                            key="enrollment-view"
                            onBack={() => setSelectedModule(null)}
                            user={user}
                            role={role}
                        />
                    ) : selectedModule.id === 'performance' ? (
                        <PerformanceMonitor
                            key="performance-view"
                            onBack={() => setSelectedModule(null)}
                        />
                    ) : (
                        <DetailView
                            key="detail"
                            module={selectedModule}
                            onBack={() => setSelectedModule(null)}
                            onFeatureClick={(feature) => setSelectedFeature(feature)}
                        />
                    )
                ) : (
                    <motion.div
                        key="grid"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                    >
                        <div style={{ marginBottom: '3rem' }}>
                            <h1 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#0f172a', letterSpacing: '-0.03em', marginBottom: '0.5rem' }}>
                                Academic <span style={{ color: '#3b82f6' }}>Planning</span>
                            </h1>
                            <p style={{ fontSize: '1.1rem', color: '#64748b', fontWeight: '500' }}>
                                Centralized management for institutional schedules, curriculum, and student progression.
                            </p>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
                            {visibleModules.map((module) => (
                                <AcademicModule
                                    key={module.id}
                                    {...module}
                                    onClick={() => setSelectedModule(module)}
                                />
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AcademicsManager;
