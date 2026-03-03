import React, { useState } from 'react';
import { STUDENTS } from '../utils/studentData';
import { motion } from 'framer-motion';
import { GraduationCap, Search, Filter, Hash, Star, Calendar, ArrowLeft, Eye, Target, Sparkles } from 'lucide-react';
import StudentProfile from './StudentProfile';
import DepartmentSelector from './DepartmentSelector';
import { getAllowedDepartments } from '../utils/deptUtils';
import { calculateLiveAttendance, calculateLiveIA } from '../utils/academicUtils';

const StudentsManager = ({ user, role }) => {
    const [students] = useState(() => {
        const saved = localStorage.getItem('college_students');
        let parsed = [];

        // Default data if storage is empty
        if (!saved) {
            parsed = STUDENTS.map(s => ({
                ...s,
                dept: 'CSE',
                sem: '2nd'
            }));
        } else {
            parsed = JSON.parse(saved);
        }

        // Map enrolled students to display format with live data
        return parsed.map(s => ({
            ...s,
            reg: s.usn || s.reg, // Map USN to reg for display
            ia: calculateLiveIA(s.id),
            attendance: calculateLiveAttendance(s.usn || s.reg),
            status: 'Active'
        }));
    });

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDept, setSelectedDept] = useState('All');
    const [selectedStudent, setSelectedStudent] = useState(null);

    const departmentsList = getAllowedDepartments(user, role);
    const displayedDepartments = selectedDept === 'All'
        ? departmentsList
        : departmentsList.filter(d => d === selectedDept);

    if (selectedStudent) {
        return (
            <div style={{ width: '100%' }}>
                <motion.button
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    onClick={() => setSelectedStudent(null)}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.75rem 1.25rem',
                        borderRadius: '14px',
                        border: '1px solid rgba(0,0,0,0.05)',
                        background: 'white',
                        color: '#64748b',
                        fontWeight: '800',
                        cursor: 'pointer',
                        marginBottom: '2rem',
                        transition: 'all 0.2s',
                        fontSize: '0.9rem'
                    }}
                >
                    <ArrowLeft size={16} />
                    Directory Overview
                </motion.button>
                <StudentProfile studentData={selectedStudent} />
            </div>
        );
    }

    return (
        <div style={{ width: '100%', fontFamily: "'Outfit', sans-serif" }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3.5rem', gap: '2rem' }}>
                <div style={{ position: 'relative', flex: 1, maxWidth: '450px' }}>
                    <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}>
                        <Search size={18} />
                    </div>
                    <input
                        type="text"
                        placeholder="Filter by name or identity code..."
                        style={{
                            width: '100%',
                            padding: '0.875rem 1rem 0.875rem 2.75rem',
                            borderRadius: '16px',
                            border: '1px solid rgba(0,0,0,0.05)',
                            background: 'white',
                            fontSize: '0.95rem',
                            fontWeight: '600',
                            outline: 'none',
                            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)'
                        }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <DepartmentSelector
                    departments={departmentsList}
                    selectedDept={selectedDept}
                    setSelectedDept={setSelectedDept}
                />
            </div>

            {displayedDepartments.map(dept => {
                const deptStudents = students.filter(s =>
                    s.dept === dept &&
                    (s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        s.reg.toLowerCase().includes(searchTerm.toLowerCase()))
                );

                if (deptStudents.length === 0) return null;

                return (
                    <div key={dept} style={{ marginBottom: '5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2.5rem' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '16px', background: 'rgba(59, 130, 246, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6', border: '1px solid rgba(59, 130, 246, 0.1)' }}>
                                <GraduationCap size={24} />
                            </div>
                            <div>
                                <h2 style={{ fontSize: '1.75rem', fontWeight: '900', color: '#0f172a', letterSpacing: '-0.03em' }}>
                                    {dept} <span style={{ color: '#3b82f6' }}>Cohort</span>
                                </h2>
                                <p style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Registry Capacity: {deptStudents.length} Verified Entries</p>
                            </div>
                            <div style={{ height: '1px', flex: 1, background: 'linear-gradient(to right, #f1f5f9, transparent)', marginLeft: '1rem' }}></div>
                        </div>

                        <div style={{ backgroundColor: 'white', borderRadius: '32px', border: '1px solid rgba(0,0,0,0.03)', overflow: 'hidden', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.02)' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                <thead>
                                    <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                                        <th style={{ padding: '1.75rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '0.15em' }}>Identity Registry</th>
                                        <th style={{ padding: '1.75rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '0.15em' }}>Semester</th>
                                        <th style={{ padding: '1.75rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '0.15em' }}>IA Percentage</th>
                                        <th style={{ padding: '1.75rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '0.15em' }}>Presence Flux</th>
                                        <th style={{ padding: '1.75rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '0.15em', textAlign: 'right' }}>Management</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {deptStudents.map((s) => (
                                        <tr key={s.id}
                                            style={{ borderBottom: '1px solid rgba(0,0,0,0.02)', transition: 'all 0.2s', cursor: 'pointer' }}
                                            onClick={() => setSelectedStudent(s)}
                                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#fbfcfd'}
                                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
                                        >
                                            <td style={{ padding: '1.5rem' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                                                    <div style={{
                                                        width: '48px',
                                                        height: '48px',
                                                        borderRadius: '14px',
                                                        backgroundColor: '#f1f5f9',
                                                        color: '#3b82f6',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        fontWeight: '900',
                                                        fontSize: '1.2rem',
                                                        border: '1px solid rgba(0,0,0,0.03)'
                                                    }}>
                                                        {s.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <div style={{ fontWeight: '800', color: '#0f172a', fontSize: '1rem' }}>{s.name}</div>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.2rem' }}>
                                                            <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '700' }}>{s.reg}</span>
                                                            <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#cbd5e1' }} />
                                                            <span style={{ fontSize: '0.75rem', color: '#3b82f6', fontWeight: '800' }}>STUDENT</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td style={{ padding: '1.5rem' }}>
                                                <div style={{
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    gap: '0.6rem',
                                                    padding: '0.5rem 1rem',
                                                    background: '#f8fafc',
                                                    borderRadius: '12px',
                                                    fontWeight: '800',
                                                    fontSize: '0.85rem',
                                                    color: '#0f172a'
                                                }}>
                                                    <Calendar size={14} color="#3b82f6" /> {s.sem}
                                                </div>
                                            </td>
                                            <td style={{ padding: '1.5rem' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: '900', color: '#ea580c', fontSize: '1rem' }}>
                                                    <Sparkles size={16} fill="#fbbf24" strokeWidth={0} /> {s.ia}
                                                </div>
                                            </td>
                                            <td style={{ padding: '1.5rem' }}>
                                                <div style={{ width: '120px', height: '6px', backgroundColor: '#f1f5f9', borderRadius: '10px', overflow: 'hidden', marginBottom: '0.5rem' }}>
                                                    <div style={{ width: s.attendance, height: '100%', borderRadius: '10px', background: 'linear-gradient(to right, #10b981, #34d399)' }}></div>
                                                </div>
                                                <div style={{ fontSize: '0.75rem', fontWeight: '900', color: '#10b981' }}>{s.attendance} CAPTURED</div>
                                            </td>
                                            <td style={{ padding: '1.5rem', textAlign: 'right' }}>
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setSelectedStudent(s);
                                                    }}
                                                    style={{
                                                        display: 'inline-flex',
                                                        alignItems: 'center',
                                                        gap: '0.6rem',
                                                        padding: '0.6rem 1.25rem',
                                                        borderRadius: '14px',
                                                        border: '1px solid #f1f5f9',
                                                        background: 'white',
                                                        fontSize: '0.8rem',
                                                        fontWeight: '800',
                                                        color: '#0f172a',
                                                        cursor: 'pointer',
                                                        transition: 'all 0.2s',
                                                        boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                                                    }}
                                                >
                                                    <Eye size={14} color="#3b82f6" />
                                                    View Asset
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default StudentsManager;

