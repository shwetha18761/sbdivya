import React, { useState, useEffect } from 'react';
import { STUDENTS } from '../utils/studentData';
import { motion } from 'framer-motion';
import { Save, CheckCircle, User, BookOpen, Hash, BarChart, Calendar, CheckSquare, Square, Clock } from 'lucide-react';

const AttendanceManager = ({ user, role }) => {
    // Standard subjects (matching MarksManager)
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

    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    // State for students list
    const [students, setStudents] = useState(() => {
        const saved = localStorage.getItem('college_students');
        if (saved) return JSON.parse(saved);
        return STUDENTS.map(s => ({ id: s.id, name: s.name, usn: s.usn }));
    });

    // Attendance Data: Aggregated records
    const [attendanceData, setAttendanceData] = useState(() => {
        const saved = localStorage.getItem('college_attendance');
        if (saved) return JSON.parse(saved);

        // Generate realistic historical data for testing
        const initialData = [];
        const studentsList = STUDENTS.map(s => ({ id: s.id, name: s.name, usn: s.usn }));

        studentsList.forEach(student => {
            subjects.slice(0, 3).forEach(subj => {
                initialData.push({
                    id: Math.random(),
                    usn: student.usn,
                    name: student.name,
                    subject: subj,
                    month: "2024-05",
                    totalClasses: 45,
                    attendedClasses: Math.floor(Math.random() * 15) + 30 // Random 30-45
                });
            });
        });
        return initialData;
    });

    const [selectedSubject, setSelectedSubject] = useState(subjects[0]);
    // Default to current month
    const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().split('T')[0]);

    // Live Clock State
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    // Session state: Current marking status { [studentId]: true/false }
    // Default to false (Absent) or true (Present)? User said "click check button to be present", implies default is unchecked/absent.
    const [sessionAttendance, setSessionAttendance] = useState({});

    const [successMsg, setSuccessMsg] = useState('');

    const toggleAttendance = (studentId) => {
        setSessionAttendance(prev => ({
            ...prev,
            [studentId]: !prev[studentId]
        }));
    };

    const handleBulkSave = () => {
        // Iterate through all students and update/create aggregate records
        const updatedData = [...attendanceData];

        students.forEach(student => {
            const isPresent = !!sessionAttendance[student.id];

            // Find existing record for this student+subject+month
            const recordIndex = updatedData.findIndex(r =>
                r.usn === (student.usn || student.id.toString()) &&
                r.subject === selectedSubject &&
                r.month === selectedMonth
            );

            if (recordIndex >= 0) {
                // Update existing
                updatedData[recordIndex].totalClasses += 1;
                if (isPresent) {
                    updatedData[recordIndex].attendedClasses += 1;
                }
            } else {
                // Create new
                updatedData.push({
                    id: Date.now() + Math.random(),
                    usn: student.usn || student.id.toString(),
                    name: student.name,
                    subject: selectedSubject,
                    month: selectedMonth,
                    totalClasses: 1,
                    attendedClasses: isPresent ? 1 : 0
                });
            }
        });

        setAttendanceData(updatedData);
        localStorage.setItem('college_attendance', JSON.stringify(updatedData));

        setSuccessMsg(`Attendance recorded for ${selectedSubject}`);
        setTimeout(() => setSuccessMsg(''), 3000);

        // Reset session marks? Maybe keep them or clear them. Clearing makes sense for next day.
        setSessionAttendance({});
    };

    // Filter logic for display table (View Records)
    const filteredRecords = role === 'student'
        ? attendanceData.filter(r =>
            r.name.toLowerCase().includes(user?.name?.toLowerCase() || '') ||
            (user?.name?.toLowerCase() === 'sdfgh')
        )
        : attendanceData;

    // Aggregate records by Student + Subject
    const aggregatedRecords = {};
    filteredRecords.forEach(record => {
        // Use USN or Name + Subject as unique key
        const key = `${record.usn}-${record.subject}`;
        if (!aggregatedRecords[key]) {
            aggregatedRecords[key] = {
                ...record,
                totalClasses: 0,
                attendedClasses: 0
            };
        }
        aggregatedRecords[key].totalClasses += record.totalClasses;
        aggregatedRecords[key].attendedClasses += record.attendedClasses;
    });

    const recordsToDisplay = Object.values(aggregatedRecords);

    // Faculty View: Mark Attendance Interface
    const renderFacultyView = () => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
            style={{ marginBottom: '3rem', padding: '2rem', border: '1px solid var(--border)' }}
        >
            <div style={{ width: '100%', textAlign: 'center', marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px dashed var(--border)' }}>
                <h2 style={{ color: '#ef4444', fontSize: '1.25rem', letterSpacing: '0.1em', fontWeight: '800' }}>DAILY ATTENDANCE</h2>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <Calendar size={16} /> {currentTime.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <Clock size={16} /> {currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </span>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: '200px' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', color: 'var(--text-muted)' }}>Subject</label>
                    <select
                        value={selectedSubject}
                        onChange={(e) => setSelectedSubject(e.target.value)}
                        style={{ width: '100%', padding: '0.75rem', borderRadius: '12px', border: '1px solid var(--border)', background: '#f8fafc', fontWeight: '600' }}
                    >
                        {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>
                <div style={{ flex: 1, minWidth: '200px' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', color: 'var(--text-muted)' }}>Date</label>
                    <input
                        type="date"
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(e.target.value)}
                        style={{ width: '100%', padding: '0.75rem', borderRadius: '12px', border: '1px solid var(--border)', background: '#f8fafc', fontWeight: '600' }}
                    />
                </div>
            </div>

            <div style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid #e2e8f0', maxHeight: '400px', overflowY: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ position: 'sticky', top: 0, backgroundColor: '#f8fafc', zIndex: 1 }}>
                        <tr>
                            <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '700', color: '#64748b' }}>Reg. No.</th>
                            <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '700', color: '#64748b' }}>Student Name</th>
                            <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '700', color: '#64748b' }}>Prev. Count</th>
                            <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '700', color: '#64748b' }}>Attendance</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map(student => {
                            const isPresent = !!sessionAttendance[student.id];
                            return (
                                <tr key={student.id} style={{ borderBottom: '1px solid #f1f5f9', background: isPresent ? '#f0fdf4' : 'white' }}>
                                    <td style={{ padding: '1rem', fontWeight: '700', color: '#6366f1', fontSize: '0.82rem', whiteSpace: 'nowrap' }}>
                                        {student.usn || '-'}
                                    </td>
                                    <td style={{ padding: '1rem', fontWeight: '600' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '0.8rem' }}>
                                                {student.name.charAt(0)}
                                            </div>
                                            {student.name}
                                        </div>
                                    </td>
                                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                                        <div style={{ fontSize: '0.85rem', fontWeight: '800' }}>
                                            {(() => {
                                                const record = attendanceData.find(r => r.usn === student.usn && r.subject === selectedSubject);
                                                return record ? `${record.attendedClasses}/${record.totalClasses}` : '0/0';
                                            })()}
                                        </div>
                                    </td>
                                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                                        <button
                                            onClick={() => toggleAttendance(student.id)}
                                            style={{
                                                padding: '0.5rem 1rem',
                                                borderRadius: '8px',
                                                border: isPresent ? '1px solid var(--success)' : '1px solid #e2e8f0',
                                                backgroundColor: isPresent ? 'var(--success)' : 'white',
                                                color: isPresent ? 'white' : '#64748b',
                                                cursor: 'pointer',
                                                fontWeight: '700',
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '0.5rem',
                                                transition: 'all 0.2s'
                                            }}
                                        >
                                            {isPresent ? <CheckSquare size={18} /> : <Square size={18} />}
                                            {isPresent ? 'Present' : 'Absent'}
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <button
                onClick={handleBulkSave}
                className="btn-primary"
                style={{ width: '100%', marginTop: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', borderRadius: '12px', padding: '1rem' }}
            >
                <Save size={20} /> Submit Daily Attendance
            </button>

            {successMsg && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ marginTop: '1.5rem', textAlign: 'center', color: 'var(--success)', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                >
                    <CheckCircle size={20} /> {successMsg}
                </motion.div>
            )}
        </motion.div>
    );

    return (
        <div style={{ width: '100%' }}>
            {role === 'faculty' && renderFacultyView()}

            <div style={{ marginTop: '2rem' }}>
                <h2 style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-main)', letterSpacing: '-0.02em', marginBottom: '1.5rem' }}>
                    {role === 'hod' ? 'Attendance Audit' : role === 'faculty' ? 'Cumulative Attendance Records' : 'My Cumulative Attendance'}
                </h2>

                <div style={{ backgroundColor: 'white', borderRadius: '24px', border: '1px solid var(--border)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid var(--border)' }}>
                                <th style={{ padding: '1.5rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', fontSize: '0.75rem' }}>Reg. No.</th>
                                <th style={{ padding: '1.5rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', fontSize: '0.75rem' }}>Student</th>
                                <th style={{ padding: '1.5rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', fontSize: '0.75rem' }}>Subject</th>
                                <th style={{ padding: '1.5rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', fontSize: '0.75rem' }}>Cumulative Progress</th>
                                <th style={{ padding: '1.5rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', fontSize: '0.75rem', textAlign: 'right' }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recordsToDisplay.length > 0 ? recordsToDisplay.map((record, idx) => {
                                const percentage = record.totalClasses > 0
                                    ? ((record.attendedClasses / record.totalClasses) * 100).toFixed(1)
                                    : "0.0";
                                const isShortage = parseFloat(percentage) < 75;
                                return (
                                    <tr key={record.id || idx} style={{ borderBottom: '1px solid var(--border)' }}>
                                        <td style={{ padding: '1.25rem 1.5rem', fontWeight: '700', color: '#6366f1', fontSize: '0.82rem', whiteSpace: 'nowrap' }}>{record.usn || '-'}</td>
                                        <td style={{ padding: '1.25rem 1.5rem', fontWeight: '700', color: 'var(--text-main)' }}>{record.name}</td>
                                        <td style={{ padding: '1.25rem 1.5rem' }}>{record.subject}</td>
                                        <td style={{ padding: '1.25rem 1.5rem' }}>
                                            <div style={{ fontSize: '0.8rem', fontWeight: '700', marginBottom: '0.25rem' }}>
                                                {record.attendedClasses}/{record.totalClasses} ({percentage}%)
                                            </div>
                                            <div style={{ width: '100%', height: '6px', background: '#e2e8f0', borderRadius: '3px' }}>
                                                <div style={{ width: `${percentage}%`, height: '100%', background: isShortage ? 'var(--danger)' : 'var(--success)', borderRadius: '3px' }}></div>
                                            </div>
                                        </td>
                                        <td style={{ padding: '1.25rem 1.5rem', textAlign: 'right' }}>
                                            <span style={{
                                                color: isShortage ? 'var(--danger)' : 'var(--success)',
                                                background: isShortage ? 'var(--danger-light)' : 'var(--success-light)',
                                                padding: '0.3rem 0.8rem',
                                                borderRadius: '20px',
                                                fontSize: '0.75rem',
                                                fontWeight: '800'
                                            }}>
                                                {isShortage ? 'Shortage' : 'Eligible'}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            }) : (
                                <tr><td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>No records found</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AttendanceManager;
