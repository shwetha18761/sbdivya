import React, { useState, useMemo } from 'react';
import { STUDENTS } from '../utils/studentData';
import { motion } from 'framer-motion';
import {
    BarChart3,
    TrendingUp,
    TrendingDown,
    Award,
    AlertCircle,
    ArrowLeft,
    PieChart,
    Users,
    BookOpen
} from 'lucide-react';
import { getLiveSubjects, calculateCIEPercentage } from '../utils/academicUtils';

const PerformanceMonitor = ({ onBack }) => {
    // Load data from localStorage
    const students = useMemo(() => {
        const saved = localStorage.getItem('college_students');
        return saved ? JSON.parse(saved) : STUDENTS.map(s => ({ ...s, branch: s.dept || 'CSE', semester: s.sem || '2nd' }));
    }, []);

    const marksData = useMemo(() => {
        const saved = localStorage.getItem('college_batch_marks');
        return saved ? JSON.parse(saved) : {};
    }, []);

    // Configuration for default view
    const [selectedSem, setSelectedSem] = useState('Semester-6');
    const [selectedSec, setSelectedSec] = useState('Section-A');
    const [selectedCIE, setSelectedCIE] = useState('CIE-1');

    // --- ANALYTICS CALCULATIONS ---

    const getStudentMarks = (studentId) => {
        const key = `${selectedSem}-${selectedSec}-${selectedCIE}`;
        return marksData[key]?.[studentId] || {};
    };

    const calculatePercentage = (studentId) => {
        const marks = getStudentMarks(studentId);
        return calculateCIEPercentage(marks);
    };

    const analytics = useMemo(() => {
        if (students.length === 0) return null;

        const studentPerformance = students
            .filter(s => s.sem === selectedSem.replace('Semester-', '') + 'th' || true) // Simplified filtering
            .map(s => {
                const percentage = calculatePercentage(s.id);
                return { ...s, percentage };
            });

        const totalStudents = studentPerformance.length;
        const passCount = studentPerformance.filter(s => s.percentage >= 40).length;
        const avgPercentage = studentPerformance.reduce((acc, curr) => acc + curr.percentage, 0) / (totalStudents || 1);

        const sortedStudents = [...studentPerformance].sort((a, b) => b.percentage - a.percentage);
        const toppers = sortedStudents.slice(0, 3);
        const underperformers = sortedStudents.filter(s => s.percentage < 60 && s.percentage > 0);

        // Subject-wise averages
        const liveSubjects = getLiveSubjects();
        const subjectAverages = liveSubjects.map(sub => {
            let total = 0;
            let count = 0;
            students.forEach(s => {
                const m = getStudentMarks(s.id);
                const val = parseFloat(m[sub]);
                if (!isNaN(val)) {
                    total += val;
                    count++;
                }
            });
            return { subject: sub, average: count ? (total / count).toFixed(1) : 0 };
        });

        return {
            totalStudents,
            passCount,
            passPercentage: totalStudents ? ((passCount / totalStudents) * 100).toFixed(1) : 0,
            avgPercentage: avgPercentage.toFixed(1),
            toppers,
            underperformers,
            subjectAverages
        };
    }, [students, marksData, selectedSem, selectedSec, selectedCIE]);

    // Helper for cards
    const StatCard = ({ title, value, subtext, icon: Icon, color, bg }) => (
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '20px', border: '1px solid #f1f5f9', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <div>
                <p style={{ color: '#64748b', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{title}</p>
                <h3 style={{ fontSize: '2rem', fontWeight: '900', color: '#0f172a', lineHeight: '1' }}>{value}</h3>
                <p style={{ fontSize: '0.8rem', color: color, fontWeight: '600', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    {subtext}
                </p>
            </div>
            <div style={{ padding: '0.75rem', background: bg, borderRadius: '14px', color: color }}>
                <Icon size={24} />
            </div>
        </div>
    );

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ maxWidth: '1200px', margin: '0 auto' }}>
            {/* Header */}
            <div style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#0f172a', letterSpacing: '-0.03em' }}>Performance <span style={{ color: '#3b82f6' }}>Monitoring</span></h1>
                    <p style={{ fontSize: '1.1rem', color: '#64748b', fontWeight: '500' }}>Real-time academic analytics and insights.</p>
                </div>
                <button onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', background: 'white', border: '1px solid #e2e8f0', borderRadius: '14px', fontWeight: '700', color: '#64748b', cursor: 'pointer' }}>
                    <ArrowLeft size={18} /> Back
                </button>
            </div>

            {/* Controls */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', background: 'white', padding: '1rem', borderRadius: '20px', width: 'fit-content', border: '1px solid #e2e8f0' }}>
                {['Semester-6', 'Semester-5'].map(sem => (
                    <button key={sem} onClick={() => setSelectedSem(sem)} style={{ padding: '0.5rem 1rem', borderRadius: '10px', border: 'none', background: selectedSem === sem ? '#eff6ff' : 'transparent', color: selectedSem === sem ? '#3b82f6' : '#64748b', fontWeight: '700', cursor: 'pointer' }}>{sem}</button>
                ))}
                <div style={{ width: '1px', background: '#e2e8f0' }}></div>
                {['CIE-1', 'CIE-2', 'CIE-3'].map(cie => (
                    <button key={cie} onClick={() => setSelectedCIE(cie)} style={{ padding: '0.5rem 1rem', borderRadius: '10px', border: 'none', background: selectedCIE === cie ? '#eff6ff' : 'transparent', color: selectedCIE === cie ? '#3b82f6' : '#64748b', fontWeight: '700', cursor: 'pointer' }}>{cie}</button>
                ))}
            </div>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
                <StatCard
                    title="Batch Average"
                    value={`${analytics?.avgPercentage}%`}
                    subtext="Aggregate Performance"
                    icon={TrendingUp}
                    color="#0ea5e9"
                    bg="#f0f9ff"
                />
                <StatCard
                    title="Pass Percentage"
                    value={`${analytics?.passPercentage}%`}
                    subtext={`${analytics?.passCount} / ${analytics?.totalStudents} Students Passed`}
                    icon={PieChart}
                    color="#10b981"
                    bg="#ecfdf5"
                />
                <StatCard
                    title="Top Score"
                    value={`${analytics?.toppers[0]?.percentage.toFixed(1) || 0}%`}
                    subtext={`Highest in ${selectedCIE}`}
                    icon={Award}
                    color="#f59e0b"
                    bg="#fffbeb"
                />
                <StatCard
                    title="At Risk"
                    value={analytics?.underperformers.length}
                    subtext="Students < 60%"
                    icon={AlertCircle}
                    color="#ef4444"
                    bg="#fef2f2"
                />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                {/* Subject Performance */}
                <div style={{ background: 'white', padding: '2rem', borderRadius: '24px', border: '1px solid #e2e8f0' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0f172a', marginBottom: '1.5rem' }}>Subject-wise Performance</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {analytics?.subjectAverages.map((sub, idx) => (
                            <div key={idx}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.9rem', fontWeight: '600', color: '#475569' }}>
                                    <span>{sub.subject}</span>
                                    <span>{sub.average} Avg</span>
                                </div>
                                <div style={{ width: '100%', height: '8px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{ width: `${Math.min(sub.average, 100)}%`, height: '100%', background: sub.average > 75 ? '#10b981' : sub.average > 50 ? '#f59e0b' : '#ef4444', borderRadius: '4px' }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Top Performers */}
                <div style={{ background: 'white', padding: '2rem', borderRadius: '24px', border: '1px solid #e2e8f0', height: 'fit-content' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0f172a', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Award size={20} color="#f59e0b" /> Top Performers
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {analytics?.toppers.map((student, idx) => (
                            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '16px', background: idx === 0 ? '#fffbeb' : '#f8fafc', border: idx === 0 ? '1px solid #fcd34d' : '1px solid #f1f5f9' }}>
                                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: idx === 0 ? '#fbbf24' : '#cbd5e1', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '0.9rem' }}>
                                    {idx + 1}
                                </div>
                                <div>
                                    <div style={{ fontWeight: '800', color: '#0f172a' }}>{student.name}</div>
                                    <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{student.percentage.toFixed(2)}%</div>
                                </div>
                            </div>
                        ))}
                        {analytics?.toppers.length === 0 && <p style={{ color: '#94a3b8', textAlign: 'center' }}>No data available</p>}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default PerformanceMonitor;
