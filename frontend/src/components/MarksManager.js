import React, { useState, useMemo } from 'react';
import { STUDENTS } from '../utils/studentData';
import { motion } from 'framer-motion';
import {
    Save, CheckCircle, Calculator, Users, Search, UserPlus, Sigma, TrendingUp,
    Lock, Clock, Eye, EyeOff, BookOpen, GraduationCap, LayoutGrid
} from 'lucide-react';

// ─── Student Metadata ────────────────────────────────────────────────
// All 2025-batch students: Year-1, current semester Semester-2
const STUDENT_META = STUDENTS.reduce((acc, s) => {
    acc[s.id] = { year: 'Year-1', semester: 'Semester-2', section: `Section-${s.section}` };
    return acc;
}, {});

const MarksManager = ({ user, role }) => {
    const subjects = [
        "Engineering Mathematics-II",
        "Essential English Communication",
        "Computer Aided Engineering Graphics",
        "Thinking Programming with Python",
        "Indian Constitution",
        "Data Structures with Python",
        "Operating System and Administration",
        "OOP and Design with Java",
        "Software Engineering"
    ];

    const cies = ['CIE-1', 'CIE-2', 'CIE-3', 'CIE-4'];
    const [selectedCIE, setSelectedCIE] = useState('CIE-1');
    const [selectedYear, setSelectedYear] = useState('Year-1');
    const [selectedSemester, setSelectedSemester] = useState('Semester-2');
    const [selectedSection, setSelectedSection] = useState('Section-A');

    const years = ['Year-1', 'Year-2', 'Year-3'];
    const yearToSems = {
        'Year-1': ['Semester-1', 'Semester-2'],
        'Year-2': ['Semester-3', 'Semester-4'],
        'Year-3': ['Semester-5', 'Semester-6']
    };
    const sections = ['Section-A', 'Section-B', 'Section-C', 'Section-D'];

    const isCumulative = selectedCIE === 'Cumulative';

    // ─── Students ────────────────────────────────────────────────────
    const [students, setStudents] = useState(() => {
        const saved = localStorage.getItem('college_students');
        if (saved) return JSON.parse(saved);
        return STUDENTS.map(s => ({ id: s.id, name: s.name }));
    });

    const [newStudentName, setNewStudentName] = useState('');

    // ─── Marks ───────────────────────────────────────────────────────
    const [marks, setMarks] = useState(() => {
        const DATA_VERSION = 'v4';
        const savedVersion = localStorage.getItem('college_batch_marks_version');
        if (savedVersion !== DATA_VERSION) {
            localStorage.removeItem('college_batch_marks');
            localStorage.setItem('college_batch_marks_version', DATA_VERSION);
        }
        const saved = localStorage.getItem('college_batch_marks');
        let existingData = saved ? JSON.parse(saved) : {};

        if (Object.keys(existingData).length === 0) {
            const allStudents = [
                // Section A
                101, 102, 103, 104, 105, 106, 107, 108, 109, 110,
                111, 112, 113, 114, 115, 116, 117, 118, 119, 120,
                121, 122, 123, 124, 125, 126, 127, 128, 129, 130,
                131, 132, 133, 134, 135, 136, 137, 138, 139, 140,
                141, 142, 143, 144, 145, 146, 147, 148, 149, 150,
                151, 152, 153, 154, 155, 156, 157, 158, 159, 160,
                161, 162, 163,
                // Section B
                264, 265, 266, 267, 268, 269, 270, 271, 272, 273,
                274, 275, 276, 277, 278, 279, 280, 281, 282, 283,
                284, 285, 286, 287, 288, 289, 290, 291, 292, 293,
                294, 295, 296, 297, 298, 299, 300, 301, 302, 303,
                304, 305, 306, 307, 308, 309, 310, 311, 312, 313,
                314, 315, 316, 317, 318, 319, 320, 321, 322, 323,
                324, 325, 326
            ];
            const subjectList = [
                "Engineering Mathematics-II", "Essential English Communication",
                "Computer Aided Engineering Graphics", "Thinking Programming with Python",
                "Indian Constitution", "Data Structures with Python",
                "Operating System and Administration", "OOP and Design with Java",
                "Software Engineering"
            ];
            const seedSems = ['Semester-1', 'Semester-2', 'Semester-3', 'Semester-4', 'Semester-5', 'Semester-6'];
            const seedSecs = ['Section-A', 'Section-B', 'Section-C', 'Section-D'];
            const seedCIEs = ['CIE-1', 'CIE-2', 'CIE-3', 'CIE-4'];
            const seedMark = (id, subIdx, cieIdx) => Math.min(((id * 7 + subIdx * 13 + cieIdx * 5) % 36) + 55, 95);

            seedSems.forEach(sem => {
                seedSecs.forEach(sec => {
                    seedCIEs.forEach((cie, cieIdx) => {
                        const key = `${sem}-${sec}-${cie}`;
                        existingData[key] = {};
                        allStudents.forEach(id => {
                            existingData[key][id] = {};
                            subjectList.forEach((sub, subIdx) => {
                                existingData[key][id][sub] = seedMark(id, subIdx, cieIdx);
                            });
                        });
                    });
                });
            });
            localStorage.setItem('college_batch_marks', JSON.stringify(existingData));
        }
        return existingData;
    });

    // ─── Published CIEs ──────────────────────────────────────────────
    // Format: { "Semester-2-Section-A": ["CIE-1", "CIE-2"], ... }
    const [publishedCIEs, setPublishedCIEs] = useState(() => {
        const saved = localStorage.getItem('college_published_cies');
        return saved ? JSON.parse(saved) : {};
    });

    const getPublishKey = (sem, sec) => `${sem}-${sec}`;

    const isPublished = (sem, sec, cie) => {
        const key = getPublishKey(sem, sec);
        return (publishedCIEs[key] || []).includes(cie);
    };

    const togglePublish = (cie) => {
        const key = getPublishKey(selectedSemester, selectedSection);
        const current = publishedCIEs[key] || [];
        const updated = current.includes(cie)
            ? current.filter(c => c !== cie)
            : [...current, cie];
        const newState = { ...publishedCIEs, [key]: updated };
        setPublishedCIEs(newState);
        localStorage.setItem('college_published_cies', JSON.stringify(newState));
    };

    // ─── Marks helpers ───────────────────────────────────────────────
    const updateContextMark = (studentId, subject, value) => {
        const key = `${selectedSemester}-${selectedSection}-${selectedCIE}`;
        setMarks(prev => ({
            ...prev,
            [key]: {
                ...prev[key],
                [studentId]: { ...(prev[key]?.[studentId] || {}), [subject]: value }
            }
        }));
    };

    const handleMarkChange = (studentId, subject, value) => {
        if (value !== '' && (isNaN(value) || value < 0 || value > 100)) return;
        updateContextMark(studentId, subject, value);
    };

    const [showSuccess, setShowSuccess] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredStudents = useMemo(() =>
        students.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase())),
        [searchTerm, students]
    );

    const handleAddStudent = (e) => {
        e.preventDefault();
        if (!newStudentName.trim()) return;
        const newId = Date.now();
        const newStudent = { id: newId, name: newStudentName.trim() };
        const updatedStudents = [...students, newStudent];
        setStudents(updatedStudents);
        localStorage.setItem('college_students', JSON.stringify(updatedStudents));
        const newMarksEntry = {};
        subjects.forEach(sub => newMarksEntry[sub] = '');
        setMarks(prev => {
            const updated = { ...prev };
            years.forEach(year => {
                yearToSems[year].forEach(sem => {
                    sections.forEach(sec => {
                        cies.forEach(cie => {
                            const key = `${sem}-${sec}-${cie}`;
                            updated[key] = { ...(updated[key] || {}), [newId]: { ...newMarksEntry } };
                        });
                    });
                });
            });
            return updated;
        });
        setNewStudentName('');
    };

    const handleSave = () => {
        localStorage.setItem('college_batch_marks', JSON.stringify(marks));
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
    };

    // ─── STUDENT VIEW ────────────────────────────────────────────────
    if (role === 'student') {
        const studentRow = students.find(s => s.name.toLowerCase().includes(user?.name?.toLowerCase())) || students[0];
        // Auto-detect year, semester, section from metadata
        const meta = STUDENT_META[studentRow?.id] || { year: 'Year-1', semester: 'Semester-2', section: 'Section-A' };
        const { year: autoYear, semester: autoSem, section: autoSec } = meta;

        // Published CIEs for this student's sem+section
        const publishKey = getPublishKey(autoSem, autoSec);
        const publishedForStudent = publishedCIEs[publishKey] || [];

        // Only allow selecting published CIEs (or Cumulative)
        const availableCIEs = [...cies.filter(c => publishedForStudent.includes(c)), 'Cumulative'];
        // Ensure selectedCIE is valid, reset to first available if not
        const activeCIE = availableCIEs.includes(selectedCIE) ? selectedCIE : (availableCIEs[0] || 'Cumulative');

        const getMarkForStudent = (cie, sub) => {
            if (!publishedForStudent.includes(cie)) return null; // null = not published
            return marks[`${autoSem}-${autoSec}-${cie}`]?.[studentRow.id]?.[sub] ?? null;
        };

        const calcStudentTotal = () => {
            if (activeCIE === 'Cumulative') {
                let totalMarks = 0, totalPossible = 0;
                publishedForStudent.forEach(cie => {
                    totalPossible += subjects.length * 100;
                    subjects.forEach(sub => {
                        const val = parseFloat(marks[`${autoSem}-${autoSec}-${cie}`]?.[studentRow.id]?.[sub]);
                        if (!isNaN(val)) totalMarks += val;
                    });
                });
                if (totalPossible === 0) return '—';
                return ((totalMarks / totalPossible) * 100).toFixed(2) + '%';
            }
            if (!publishedForStudent.includes(activeCIE)) return '—';
            const studentMarks = marks[`${autoSem}-${autoSec}-${activeCIE}`]?.[studentRow.id];
            if (!studentMarks) return '0.00%';
            let total = 0, count = 0;
            subjects.forEach(sub => {
                const val = parseFloat(studentMarks[sub]);
                if (!isNaN(val)) { total += val; count++; }
            });
            if (count === 0) return '0.00%';
            return ((total / (subjects.length * 100)) * 100).toFixed(2) + '%';
        };

        return (
            <div className="card" style={{ padding: '2rem', textAlign: 'left', alignItems: 'flex-start' }}>
                <header style={{ marginBottom: '2rem', width: '100%' }}>
                    <h2 className="gradient-text" style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>My Academic Performance</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Viewing internal assessment marks across all subjects.</p>
                </header>

                {/* Auto-detected info badges — read-only, no dropdowns */}
                <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                    {[
                        { icon: GraduationCap, label: autoYear },
                        { icon: BookOpen, label: autoSem },
                        { icon: LayoutGrid, label: autoSec },
                    ].map(({ icon: Icon, label }) => (
                        <div key={label} style={{
                            display: 'flex', alignItems: 'center', gap: '0.5rem',
                            padding: '0.5rem 1.1rem', borderRadius: '12px',
                            background: 'linear-gradient(135deg, #eff6ff, #f0fdf4)',
                            border: '1.5px solid #bfdbfe', color: '#1d4ed8',
                            fontWeight: '800', fontSize: '0.85rem'
                        }}>
                            <Icon size={15} />
                            {label}
                        </div>
                    ))}
                </div>

                {/* CIE Tabs — only show tabs for published CIEs + Cumulative */}
                <div className="flex" style={{ gap: '0.5rem', marginBottom: '2rem', padding: '0.4rem', backgroundColor: '#f8fafc', borderRadius: '16px', width: 'fit-content', border: '1px solid #f1f5f9', flexWrap: 'wrap' }}>
                    {cies.map(cie => {
                        const pub = publishedForStudent.includes(cie);
                        const isActive = activeCIE === cie;
                        return (
                            <button
                                key={cie}
                                onClick={() => pub && setSelectedCIE(cie)}
                                title={pub ? '' : 'Results not yet published'}
                                style={{
                                    padding: '0.6rem 1.25rem',
                                    borderRadius: '12px',
                                    border: 'none',
                                    backgroundColor: isActive && pub ? 'white' : 'transparent',
                                    color: pub ? (isActive ? 'var(--primary)' : '#64748b') : '#cbd5e1',
                                    fontWeight: '800',
                                    fontSize: '0.82rem',
                                    cursor: pub ? 'pointer' : 'not-allowed',
                                    boxShadow: isActive && pub ? '0 4px 12px rgba(0,0,0,0.06)' : 'none',
                                    transition: 'all 0.2s',
                                    display: 'flex', alignItems: 'center', gap: '0.4rem'
                                }}
                            >
                                {!pub && <Lock size={12} />}
                                {cie}
                                {pub && <span style={{ fontSize: '0.6rem', background: '#d1fae5', color: '#065f46', padding: '1px 6px', borderRadius: '99px', fontWeight: '900' }}>✓</span>}
                            </button>
                        );
                    })}
                    {/* Cumulative tab — only if at least one CIE is published */}
                    {publishedForStudent.length > 0 && (
                        <button
                            onClick={() => setSelectedCIE('Cumulative')}
                            style={{
                                padding: '0.6rem 1.25rem',
                                borderRadius: '12px',
                                border: 'none',
                                backgroundColor: activeCIE === 'Cumulative' ? 'white' : 'transparent',
                                color: activeCIE === 'Cumulative' ? 'var(--primary)' : '#64748b',
                                fontWeight: '800',
                                fontSize: '0.82rem',
                                cursor: 'pointer',
                                boxShadow: activeCIE === 'Cumulative' ? '0 4px 12px rgba(0,0,0,0.06)' : 'none',
                                transition: 'all 0.2s',
                                display: 'flex', alignItems: 'center', gap: '0.4rem'
                            }}
                        >
                            <Sigma size={14} />
                            Cumulative
                        </button>
                    )}
                </div>

                {/* Marks grid */}
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', width: '100%', gap: '1.25rem' }}>
                    {subjects.map(sub => {
                        const isCumView = activeCIE === 'Cumulative';
                        let displayVal;
                        if (isCumView) {
                            let sum = 0;
                            publishedForStudent.forEach(cie => {
                                const val = parseFloat(marks[`${autoSem}-${autoSec}-${cie}`]?.[studentRow.id]?.[sub]);
                                if (!isNaN(val)) sum += val;
                            });
                            displayVal = publishedForStudent.length > 0 ? sum : null;
                        } else {
                            displayVal = publishedForStudent.includes(activeCIE)
                                ? (marks[`${autoSem}-${autoSec}-${activeCIE}`]?.[studentRow.id]?.[sub] ?? null)
                                : null;
                        }

                        const notPublished = displayVal === null;

                        return (
                            <div key={sub} className="card" style={{
                                padding: '1.25rem', textAlign: 'left', alignItems: 'flex-start',
                                border: notPublished ? '1.5px dashed #e2e8f0' : '1px solid #f0f0f0',
                                background: notPublished ? '#f8fafc' : 'white'
                            }}>
                                <p style={{ fontSize: '0.72rem', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.6rem', lineHeight: '1.3' }}>{sub}</p>
                                {notPublished ? (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#94a3b8' }}>
                                        <Clock size={18} />
                                        <span style={{ fontWeight: '700', fontSize: '0.9rem' }}>Results Awaited</span>
                                    </div>
                                ) : (
                                    <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                                        <span style={{ fontSize: '1.6rem', fontWeight: '900', color: 'var(--primary)' }}>{displayVal}</span>
                                        <span style={{ fontSize: '0.875rem', color: '#999' }}>/ {isCumView ? String(publishedForStudent.length * 100) : '100'}</span>
                                    </div>
                                )}
                            </div>
                        );
                    })}

                    {/* Overall Total Card */}
                    <div className="card" style={{ padding: '1.25rem', textAlign: 'left', alignItems: 'flex-start', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', color: 'white', border: 'none' }}>
                        <p style={{ fontSize: '0.72rem', fontWeight: '800', opacity: 0.8, textTransform: 'uppercase', marginBottom: '0.5rem' }}>OVERALL TOTAL %</p>
                        <span style={{ fontSize: '2rem', fontWeight: '900' }}>
                            {publishedForStudent.length === 0 ? '—' : calcStudentTotal()}
                        </span>
                        {publishedForStudent.length === 0 && (
                            <p style={{ fontSize: '0.75rem', opacity: 0.85, marginTop: '0.4rem' }}>No results published yet</p>
                        )}
                    </div>
                </div>

                {/* No results info banner */}
                {publishedForStudent.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{
                            marginTop: '2rem', padding: '1.25rem 1.5rem',
                            background: '#fffbeb', border: '1.5px solid #fcd34d',
                            borderRadius: '16px', display: 'flex', alignItems: 'center',
                            gap: '0.75rem', color: '#92400e', fontWeight: '600', fontSize: '0.9rem'
                        }}
                    >
                        <Clock size={20} style={{ flexShrink: 0 }} />
                        No CIE results have been published yet by your faculty. Please check back after examinations are completed.
                    </motion.div>
                )}
            </div>
        );
    }

    // ─── FACULTY / HOD / ADMIN VIEW ──────────────────────────────────
    const currentPublishKey = getPublishKey(selectedSemester, selectedSection);
    const currentIsPublished = !isCumulative && isPublished(selectedSemester, selectedSection, selectedCIE);

    return (
        <div style={{ width: '100%' }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                    backgroundColor: 'white',
                    borderRadius: '24px',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.05)',
                    padding: '2.5rem',
                    border: '1px solid var(--border)',
                    overflow: 'hidden'
                }}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem', flexWrap: 'wrap', gap: '2rem' }}>
                    <div>
                        <h2 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '0.5rem' }} className="gradient-text">Batch Marks Management</h2>
                        <p style={{ color: 'var(--text-muted)' }}>Enter marks and publish results for students to view.</p>

                        {/* Add Student Form */}
                        <form onSubmit={handleAddStudent} style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', alignItems: 'center' }}>
                            <div style={{ position: 'relative' }}>
                                <UserPlus size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                <input
                                    type="text"
                                    placeholder="Enter new student name..."
                                    value={newStudentName}
                                    onChange={(e) => setNewStudentName(e.target.value)}
                                    style={{ padding: '0.6rem 1rem 0.6rem 2.5rem', borderRadius: '12px', border: '1px solid var(--border)', backgroundColor: 'white', fontSize: '0.9rem', width: '260px', outline: 'none' }}
                                />
                            </div>
                            <button type="submit" className="btn-primary" style={{ padding: '0.6rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', backgroundColor: 'var(--success)', backgroundImage: 'none' }}>
                                <UserPlus size={18} /> Add Student
                            </button>
                        </form>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                        <div style={{ position: 'relative' }}>
                            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <input
                                type="text"
                                placeholder="Search student..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{ padding: '0.6rem 1rem 0.6rem 2.5rem', borderRadius: '12px', border: '1px solid var(--border)', backgroundColor: '#f8fafc', fontSize: '0.9rem', width: '220px', outline: 'none' }}
                            />
                        </div>
                        <button onClick={handleSave} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 2rem' }}>
                            <Save size={18} /> Save Marks
                        </button>
                    </div>
                </div>

                {/* Year / Semester / Section selectors */}
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', gap: '0.4rem', padding: '0.3rem', backgroundColor: '#f1f5f9', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
                        {years.map(year => (
                            <button key={year} onClick={() => { setSelectedYear(year); setSelectedSemester(yearToSems[year][0]); }}
                                style={{ padding: '0.5rem 1rem', borderRadius: '10px', border: 'none', backgroundColor: selectedYear === year ? 'white' : 'transparent', color: selectedYear === year ? 'var(--primary)' : '#64748b', fontWeight: '800', fontSize: '0.75rem', cursor: 'pointer', boxShadow: selectedYear === year ? '0 2px 8px rgba(0,0,0,0.05)' : 'none', transition: 'all 0.2s' }}>
                                {year}
                            </button>
                        ))}
                    </div>
                    <div style={{ display: 'flex', gap: '0.4rem', padding: '0.3rem', backgroundColor: '#f1f5f9', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
                        {yearToSems[selectedYear].map(sem => (
                            <button key={sem} onClick={() => setSelectedSemester(sem)}
                                style={{ padding: '0.5rem 1rem', borderRadius: '10px', border: 'none', backgroundColor: selectedSemester === sem ? 'white' : 'transparent', color: selectedSemester === sem ? 'var(--primary)' : '#64748b', fontWeight: '800', fontSize: '0.75rem', cursor: 'pointer', boxShadow: selectedSemester === sem ? '0 2px 8px rgba(0,0,0,0.05)' : 'none', transition: 'all 0.2s' }}>
                                {sem.replace('Semester-', 'SEM ')}
                            </button>
                        ))}
                    </div>
                    <div style={{ display: 'flex', gap: '0.4rem', padding: '0.3rem', backgroundColor: '#f1f5f9', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
                        {sections.map(sec => (
                            <button key={sec} onClick={() => setSelectedSection(sec)}
                                style={{ padding: '0.5rem 1rem', borderRadius: '10px', border: 'none', backgroundColor: selectedSection === sec ? 'white' : 'transparent', color: selectedSection === sec ? 'var(--primary)' : '#64748b', fontWeight: '800', fontSize: '0.75rem', cursor: 'pointer', boxShadow: selectedSection === sec ? '0 2px 8px rgba(0,0,0,0.05)' : 'none', transition: 'all 0.2s' }}>
                                {sec.replace('Section-', 'SEC ')}
                            </button>
                        ))}
                    </div>
                </div>

                {/* CIE Tabs with Publish toggle */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', padding: '0.4rem', backgroundColor: '#f1f5f9', borderRadius: '18px', border: '1px solid #e2e8f0' }}>
                        {[...cies, 'Cumulative'].map(cie => {
                            const pub = !isCumulative && isPublished(selectedSemester, selectedSection, cie);
                            return (
                                <button key={cie} onClick={() => setSelectedCIE(cie)}
                                    style={{
                                        padding: '0.6rem 1.5rem', borderRadius: '14px', border: 'none',
                                        backgroundColor: selectedCIE === cie ? 'white' : 'transparent',
                                        color: selectedCIE === cie ? 'var(--primary)' : '#64748b',
                                        fontWeight: '900', fontSize: '0.85rem', cursor: 'pointer',
                                        boxShadow: selectedCIE === cie ? '0 4px 12px rgba(0,0,0,0.08)' : 'none',
                                        transition: 'all 0.3s', display: 'flex', alignItems: 'center', gap: '0.5rem'
                                    }}>
                                    {cie === 'Cumulative' && <Sigma size={16} />}
                                    {cie}
                                    {pub && <span style={{ fontSize: '0.6rem', background: '#d1fae5', color: '#065f46', padding: '1px 5px', borderRadius: '99px' }}>✓</span>}
                                </button>
                            );
                        })}
                    </div>

                    {/* Publish / Unpublish button — only shown for CIE tabs, not Cumulative */}
                    {!isCumulative && (
                        <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => togglePublish(selectedCIE)}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '0.6rem',
                                padding: '0.65rem 1.5rem', borderRadius: '14px', border: 'none',
                                background: currentIsPublished
                                    ? 'linear-gradient(135deg, #d1fae5, #a7f3d0)'
                                    : 'linear-gradient(135deg, #3b82f6, #2563eb)',
                                color: currentIsPublished ? '#065f46' : 'white',
                                fontWeight: '800', fontSize: '0.85rem', cursor: 'pointer',
                                boxShadow: currentIsPublished ? '0 4px 12px rgba(5,150,105,0.2)' : '0 4px 12px rgba(37,99,235,0.3)',
                                transition: 'all 0.3s'
                            }}
                        >
                            {currentIsPublished ? <EyeOff size={16} /> : <Eye size={16} />}
                            {currentIsPublished ? `Unpublish ${selectedCIE}` : `Publish ${selectedCIE} Results`}
                        </motion.button>
                    )}

                    {currentIsPublished && (
                        <div style={{ fontSize: '0.78rem', color: '#059669', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <CheckCircle size={14} />
                            Visible to students
                        </div>
                    )}
                </div>

                {/* Marks table */}
                <div style={{ overflowX: 'auto', borderRadius: '16px', border: '1px solid #eee' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f8fafc' }}>
                                <th style={{ padding: '1.25rem', borderBottom: '2px solid #eee', color: '#444', fontWeight: '700', minWidth: '150px' }}>Student Name</th>
                                {subjects.map(sub => (
                                    <th key={sub} style={{ padding: '1.25rem', borderBottom: '2px solid #eee', color: '#444', fontWeight: '700', fontSize: '0.78rem', minWidth: '110px', lineHeight: '1.2', textAlign: 'center' }}>
                                        {sub}
                                        {isCumulative && <div style={{ fontSize: '0.6rem', color: 'var(--primary)', marginTop: '4px' }}>Σ CIE 1-4</div>}
                                    </th>
                                ))}
                                <th style={{ padding: '1.25rem', borderBottom: '2px solid #eee', color: 'var(--primary)', fontWeight: '800', textAlign: 'center' }}>
                                    {isCumulative ? 'Total Aggregate' : 'Total %'}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredStudents.map(student => {
                                const calcTotal = () => {
                                    if (isCumulative) {
                                        let t = 0;
                                        cies.forEach(cie => {
                                            subjects.forEach(sub => {
                                                const v = parseFloat(marks[`${selectedSemester}-${selectedSection}-${cie}`]?.[student.id]?.[sub]);
                                                if (!isNaN(v)) t += v;
                                            });
                                        });
                                        return t;
                                    }
                                    const sm = marks[`${selectedSemester}-${selectedSection}-${selectedCIE}`]?.[student.id];
                                    if (!sm) return '0.00%';
                                    let total = 0, count = 0;
                                    subjects.forEach(sub => { const v = parseFloat(sm[sub]); if (!isNaN(v)) { total += v; count++; } });
                                    if (count === 0) return '0.00%';
                                    return ((total / (subjects.length * 100)) * 100).toFixed(2) + '%';
                                };

                                return (
                                    <tr key={student.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                        <td style={{ padding: '1rem 1.25rem', fontWeight: '600', color: '#333' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>
                                                    {isCumulative ? <TrendingUp size={16} /> : <Users size={16} />}
                                                </div>
                                                {student.name}
                                            </div>
                                        </td>
                                        {subjects.map(sub => (
                                            <td key={sub} style={{ padding: '0.75rem 1.25rem', textAlign: 'center' }}>
                                                {isCumulative ? (
                                                    <div style={{ fontWeight: '800', color: 'var(--primary)', fontSize: '1rem' }}>
                                                        {(() => { let s = 0; cies.forEach(cie => { const v = parseFloat(marks[`${selectedSemester}-${selectedSection}-${cie}`]?.[student.id]?.[sub]); if (!isNaN(v)) s += v; }); return s; })()}
                                                    </div>
                                                ) : (
                                                    <input
                                                        type="text"
                                                        value={marks[`${selectedSemester}-${selectedSection}-${selectedCIE}`]?.[student.id]?.[sub] || ''}
                                                        onChange={(e) => handleMarkChange(student.id, sub, e.target.value)}
                                                        placeholder="-"
                                                        style={{ width: '60px', padding: '0.5rem', textAlign: 'center', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none', fontSize: '0.9rem' }}
                                                        onFocus={e => { e.target.style.borderColor = 'var(--primary)'; e.target.style.boxShadow = '0 0 0 3px var(--primary-light)'; }}
                                                        onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                                                    />
                                                )}
                                            </td>
                                        ))}
                                        <td style={{ padding: '1rem 1.25rem', textAlign: 'center' }}>
                                            <div style={{ padding: '0.5rem 0.75rem', borderRadius: '8px', backgroundColor: isCumulative ? 'var(--primary-light)' : 'var(--success-light)', color: isCumulative ? 'var(--primary)' : 'var(--success)', fontWeight: '800', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                                                {isCumulative ? <Sigma size={14} /> : <Calculator size={14} />}
                                                {calcTotal()}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {showSuccess && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        style={{ marginTop: '2rem', backgroundColor: 'var(--success-light)', color: 'var(--success)', padding: '1rem', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', fontWeight: '700' }}>
                        <CheckCircle size={20} /> Marks saved successfully
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
};

export default MarksManager;
