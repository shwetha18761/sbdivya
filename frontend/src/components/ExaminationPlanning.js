import React, { useState, useEffect } from 'react';
import { STUDENTS } from '../utils/studentData';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Calendar,
    Clock,
    MapPin,
    User,
    FileText,
    Plus,
    Trash2,
    Edit3,
    Search,
    Printer,
    Download,
    CheckCircle,
    AlertCircle,
    X,
    Save,
    Users
} from 'lucide-react';

const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    return (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(8px)' }} />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} style={{ position: 'relative', background: 'white', borderRadius: '24px', width: '100%', maxWidth: '550px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', overflow: 'hidden' }}>
                <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0f172a' }}>{title}</h3>
                    <button onClick={onClose} style={{ background: '#f1f5f9', border: 'none', color: '#64748b', padding: '0.5rem', borderRadius: '10px', cursor: 'pointer' }}><X size={18} /></button>
                </div>
                <div style={{ padding: '2rem' }}>{children}</div>
            </motion.div>
        </div>
    );
};

const ExaminationPlanning = ({ onBack }) => {
    const [activeTab, setActiveTab] = useState('schedule');
    const [exams, setExams] = useState(() => {
        const saved = localStorage.getItem('cms_exam_schedule');
        return saved ? JSON.parse(saved) : [
            { id: 1, subject: 'Engineering Mathematics-II', code: '21MAT21', date: '2026-05-15', time: '09:30 - 12:30', room: 'LH-101', invigilator: 'Dr. Sharma' },
            { id: 2, subject: 'Data Structures', code: '21CS32', date: '2026-05-18', time: '09:30 - 12:30', room: 'LH-102', invigilator: 'Prof. Verma' },
            { id: 3, subject: 'Operating Systems', code: '21CS33', date: '2026-05-20', time: '09:30 - 12:30', room: 'LH-103', invigilator: 'Mrs. Anitha' }
        ];
    });

    const [facultyList] = useState(() => {
        const saved = localStorage.getItem('cms_faculty');
        return saved ? JSON.parse(saved) : [];
    });

    const [students, setStudents] = useState(() => {
        const saved = localStorage.getItem('college_students');
        if (saved) return JSON.parse(saved);
        return STUDENTS;
    });

    useEffect(() => {
        localStorage.setItem('cms_exam_schedule', JSON.stringify(exams));
    }, [exams]);

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentExam, setCurrentExam] = useState(null); // For editing
    const [formData, setFormData] = useState({ subject: '', code: '', date: '', time: '', room: '', invigilator: '' });

    // Hall Ticket State
    const [selectedStudentId, setSelectedStudentId] = useState('');
    const selectedStudent = students.find(s => s.id.toString() === selectedStudentId);

    const handleOpenAdd = () => {
        setCurrentExam(null);
        setFormData({ subject: '', code: '', date: '', time: '', room: '', invigilator: '' });
        setIsModalOpen(true);
    };

    const handleOpenEdit = (exam) => {
        setCurrentExam(exam);
        setFormData({ ...exam });
        setIsModalOpen(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to cancel this exam?')) {
            setExams(exams.filter(e => e.id !== id));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (currentExam) {
            setExams(exams.map(ex => ex.id === currentExam.id ? { ...formData, id: currentExam.id } : ex));
        } else {
            setExams([...exams, { ...formData, id: Date.now() }]);
        }
        setIsModalOpen(false);
    };

    // Views
    const ScheduleView = () => (
        <div style={{ overflowX: 'auto', background: 'white', borderRadius: '24px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                    <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                        <th style={{ padding: '1.5rem', fontWeight: '700', color: '#64748b', fontSize: '0.8rem', textTransform: 'uppercase' }}>Subject / Code</th>
                        <th style={{ padding: '1.5rem', fontWeight: '700', color: '#64748b', fontSize: '0.8rem', textTransform: 'uppercase' }}>Date & Time</th>
                        <th style={{ padding: '1.5rem', fontWeight: '700', color: '#64748b', fontSize: '0.8rem', textTransform: 'uppercase' }}>Venue</th>
                        <th style={{ padding: '1.5rem', fontWeight: '700', color: '#64748b', fontSize: '0.8rem', textTransform: 'uppercase' }}>Invigilator</th>
                        <th style={{ padding: '1.5rem', textAlign: 'right', fontWeight: '700', color: '#64748b', fontSize: '0.8rem', textTransform: 'uppercase' }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {exams.length > 0 ? exams.map(exam => (
                        <tr key={exam.id} style={{ borderBottom: '1px solid #f1f5f9', transition: 'background 0.2s' }}>
                            <td style={{ padding: '1.25rem 1.5rem' }}>
                                <div style={{ fontWeight: '800', color: '#0f172a', marginBottom: '0.2rem' }}>{exam.subject}</div>
                                <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '600', padding: '0.2rem 0.5rem', background: '#f1f5f9', borderRadius: '6px', width: 'fit-content' }}>{exam.code}</div>
                            </td>
                            <td style={{ padding: '1.25rem 1.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#334155', fontWeight: '600', marginBottom: '0.3rem' }}>
                                    <Calendar size={16} color="#3b82f6" /> {new Date(exam.date).toLocaleDateString()}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.9rem' }}>
                                    <Clock size={16} /> {exam.time}
                                </div>
                            </td>
                            <td style={{ padding: '1.25rem 1.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '700', color: '#334155' }}>
                                    <MapPin size={16} color="#ef4444" /> {exam.room}
                                </div>
                            </td>
                            <td style={{ padding: '1.25rem 1.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600', color: '#475569' }}>
                                    <User size={16} /> {exam.invigilator}
                                </div>
                            </td>
                            <td style={{ padding: '1.25rem 1.5rem', textAlign: 'right' }}>
                                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                    <button onClick={() => handleOpenEdit(exam)} style={{ padding: '0.5rem', borderRadius: '8px', border: '1px solid #e2e8f0', background: 'white', color: '#3b82f6', cursor: 'pointer' }}><Edit3 size={16} /></button>
                                    <button onClick={() => handleDelete(exam.id)} style={{ padding: '0.5rem', borderRadius: '8px', border: '1px solid #e2e8f0', background: 'white', color: '#ef4444', cursor: 'pointer' }}><Trash2 size={16} /></button>
                                </div>
                            </td>
                        </tr>
                    )) : (
                        <tr><td colSpan="5" style={{ padding: '3rem', textAlign: 'center', color: '#94a3b8', fontWeight: '500' }}>No exams scheduled yet.</td></tr>
                    )}
                </tbody>
            </table>
        </div>
    );

    const HallTicketView = () => (
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            <div style={{ flex: '1', minWidth: '300px' }}>
                <div style={{ background: 'white', padding: '2rem', borderRadius: '24px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '1.5rem', color: '#0f172a' }}>Generate Hall Ticket</h3>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: '700', color: '#475569', fontSize: '0.9rem' }}>Select Student</label>
                        <select
                            value={selectedStudentId}
                            onChange={(e) => setSelectedStudentId(e.target.value)}
                            style={{ width: '100%', padding: '0.85rem', borderRadius: '12px', border: '1px solid #cbd5e1', fontSize: '0.95rem', outline: 'none', background: '#f8fafc' }}
                        >
                            <option value="">-- Choose Student --</option>
                            {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.usn})</option>)}
                        </select>
                    </div>

                    <div style={{ padding: '1rem', background: '#ecfdf5', borderRadius: '12px', border: '1px solid #a7f3d0', display: 'flex', gap: '1rem' }}>
                        <CheckCircle size={20} color="#059669" style={{ flexShrink: 0 }} />
                        <div>
                            <h4 style={{ fontSize: '0.9rem', fontWeight: '800', color: '#065f46', marginBottom: '0.25rem' }}>Ready to Print</h4>
                            <p style={{ fontSize: '0.8rem', color: '#047857', lineHeight: '1.4' }}>
                                Hall tickets are automatically generated based on the current exam schedule and student enrollment data.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ flex: '2', minWidth: '400px' }}>
                {selectedStudent ? (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ background: 'white', borderRadius: '8px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', overflow: 'hidden', border: '1px solid #e2e8f0' }}>
                        <div style={{ background: '#1e293b', color: 'white', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h2 style={{ fontSize: '1.5rem', fontWeight: '900', letterSpacing: '0.05em' }}>HALL TICKET</h2>
                                <p style={{ fontSize: '0.85rem', opacity: 0.8, fontWeight: '500', marginTop: '0.2rem' }}>End Semester Examination - May 2026</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ fontSize: '2rem', fontWeight: '900', opacity: 0.2 }}>ADM</div>
                            </div>
                        </div>

                        <div style={{ padding: '2rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: 'min-content 1fr', gap: '2rem', marginBottom: '2rem', borderBottom: '2px dashed #e2e8f0', paddingBottom: '2rem' }}>
                                <div style={{ width: '100px', height: '120px', background: '#f1f5f9', borderRadius: '8px', border: '1px solid #cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
                                    <User size={40} />
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                    <div>
                                        <label style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>Candidate Name</label>
                                        <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0f172a' }}>{selectedStudent.name}</div>
                                    </div>
                                    <div>
                                        <label style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>USN / Roll No.</label>
                                        <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0f172a' }}>{selectedStudent.usn}</div>
                                    </div>
                                    <div>
                                        <label style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>Semester</label>
                                        <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0f172a' }}>{selectedStudent.sem}</div>
                                    </div>
                                    <div>
                                        <label style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>Branch</label>
                                        <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0f172a' }}>Computer Science</div>
                                    </div>
                                </div>
                            </div>

                            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '2rem' }}>
                                <thead>
                                    <tr style={{ borderBottom: '2px solid #0f172a' }}>
                                        <th style={{ textAlign: 'left', padding: '0.75rem 0', fontSize: '0.8rem', fontWeight: '800', color: '#0f172a' }}>DATE & TIME</th>
                                        <th style={{ textAlign: 'left', padding: '0.75rem 0', fontSize: '0.8rem', fontWeight: '800', color: '#0f172a' }}>COURSE CODE</th>
                                        <th style={{ textAlign: 'left', padding: '0.75rem 0', fontSize: '0.8rem', fontWeight: '800', color: '#0f172a' }}>SUBJECT TITLE</th>
                                        <th style={{ textAlign: 'right', padding: '0.75rem 0', fontSize: '0.8rem', fontWeight: '800', color: '#0f172a' }}>SIGNATURE</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {exams.map(exam => (
                                        <tr key={exam.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                                            <td style={{ padding: '1rem 0', fontSize: '0.9rem', color: '#334155' }}>
                                                <div style={{ fontWeight: '700' }}>{new Date(exam.date).toLocaleDateString()}</div>
                                                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{exam.time}</div>
                                            </td>
                                            <td style={{ padding: '1rem 0', fontSize: '0.9rem', fontWeight: '700', color: '#334155' }}>{exam.code}</td>
                                            <td style={{ padding: '1rem 0', fontSize: '0.9rem', color: '#334155' }}>{exam.subject}</td>
                                            <td style={{ padding: '1rem 0', textAlign: 'right' }}>
                                                <div style={{ width: '80px', height: '30px', borderBottom: '1px solid #cbd5e1', marginLeft: 'auto' }}></div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '3rem' }}>
                                <div style={{ fontSize: '0.75rem', color: '#64748b', maxWidth: '300px' }}>
                                    <strong style={{ color: '#0f172a' }}>Instructions:</strong><br />
                                    1. Candidates must occupy their seats 15 minutes before the scheduled time.<br />
                                    2. Electronic gadgets are strictly prohibited.
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ width: '120px', height: '40px', marginBottom: '0.5rem' }}>
                                        {/* Mock Signature */}
                                        <svg viewBox="0 0 100 40" style={{ width: '100%', height: '100%' }}>
                                            <path d="M10,30 Q30,10 50,30 T90,20" stroke="#000" fill="none" strokeWidth="2" />
                                        </svg>
                                    </div>
                                    <div style={{ fontSize: '0.75rem', fontWeight: '800', color: '#0f172a', borderTop: '1px solid #cbd5e1', paddingTop: '0.5rem' }}>
                                        CONTROLLER OF EXAMS
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div style={{ background: '#f8fafc', padding: '1rem', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                            <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.25rem', background: '#3b82f6', color: 'white', borderRadius: '8px', border: 'none', fontWeight: '700', cursor: 'pointer' }}>
                                <Printer size={18} /> Print Ticket
                            </button>
                            <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.25rem', background: 'white', color: '#334155', borderRadius: '8px', border: '1px solid #cbd5e1', fontWeight: '700', cursor: 'pointer' }}>
                                <Download size={18} /> Service PDF
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <div style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', color: '#94a3b8', border: '2px dashed #e2e8f0', borderRadius: '24px' }}>
                        <FileText size={48} style={{ opacity: 0.3, marginBottom: '1rem' }} />
                        <p style={{ fontWeight: '600' }}>Select a student to generate hall ticket</p>
                    </div>
                )}
            </div>
        </div>
    );

    const SeatingView = () => {
        const rooms = ['LH-101', 'LH-102', 'LH-103', 'LH-201', 'LH-202'];
        const capacity = 25;

        const seatingPlan = rooms.map((room, idx) => {
            const start = idx * capacity;
            const end = Math.min(start + capacity, students.length);
            const roomStudents = students.slice(start, end);
            return { room, students: roomStudents };
        }).filter(item => item.students.length > 0);

        return (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
                {seatingPlan.map((plan, idx) => (
                    <motion.div
                        key={idx}
                        whileHover={{ y: -5 }}
                        style={{ background: 'white', padding: '1.5rem', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#fef2f2', color: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <MapPin size={20} />
                                </div>
                                <h4 style={{ fontWeight: '800', color: '#0f172a' }}>{plan.room}</h4>
                            </div>
                            <span style={{ fontSize: '0.75rem', fontWeight: '700', background: '#f1f5f9', color: '#475569', padding: '0.4rem 0.8rem', borderRadius: '8px' }}>
                                {plan.students.length} Students
                            </span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: '#f8fafc', borderRadius: '12px' }}>
                                <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748b' }}>From:</span>
                                <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#0f172a' }}>{plan.students[0]?.usn}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: '#f8fafc', borderRadius: '12px' }}>
                                <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748b' }}>To:</span>
                                <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#0f172a' }}>{plan.students[plan.students.length - 1]?.usn}</span>
                            </div>
                        </div>
                        <button
                            style={{ width: '100%', marginTop: '1.5rem', padding: '0.75rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: 'white', color: '#0f172a', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                        >
                            <Printer size={16} /> Print List
                        </button>
                    </motion.div>
                ))}
            </div>
        );
    };

    const InvigilationView = () => {
        // Simple logic: Map one faculty to each scheduled exam room
        const roster = exams.map((exam, idx) => {
            return {
                ...exam,
                faculty: exam.invigilator // Using the assigned faculty from the exam object
            };
        });

        return (roster.length > 0 ? (
            <div style={{ overflowX: 'auto', background: 'white', borderRadius: '24px', border: '1px solid #e2e8f0' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                            <th style={{ padding: '1.5rem', fontWeight: '700', color: '#64748b', fontSize: '0.8rem', textTransform: 'uppercase' }}>Faculty Member</th>
                            <th style={{ padding: '1.5rem', fontWeight: '700', color: '#64748b', fontSize: '0.8rem', textTransform: 'uppercase' }}>Assigned Venue</th>
                            <th style={{ padding: '1.5rem', fontWeight: '700', color: '#64748b', fontSize: '0.8rem', textTransform: 'uppercase' }}>Subject / Code</th>
                            <th style={{ padding: '1.5rem', fontWeight: '700', color: '#64748b', fontSize: '0.8rem', textTransform: 'uppercase' }}>Date & Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        {roster.map(entry => (
                            <tr key={entry.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                <td style={{ padding: '1.25rem 1.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#f0f9ff', color: '#0ea5e9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <User size={18} />
                                        </div>
                                        <div style={{ fontWeight: '800', color: '#0f172a' }}>{entry.faculty}</div>
                                    </div>
                                </td>
                                <td style={{ padding: '1.25rem 1.5rem' }}>
                                    <div style={{ fontWeight: '700', color: '#334155' }}>{entry.room}</div>
                                </td>
                                <td style={{ padding: '1.25rem 1.5rem' }}>
                                    <div style={{ fontWeight: '600', color: '#475569', fontSize: '0.9rem' }}>{entry.subject}</div>
                                    <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{entry.code}</div>
                                </td>
                                <td style={{ padding: '1.25rem 1.5rem' }}>
                                    <div style={{ fontWeight: '600', color: '#334155', fontSize: '0.9rem' }}>{new Date(entry.date).toLocaleDateString()}</div>
                                    <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{entry.time}</div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        ) : (
            <div style={{ padding: '3rem', textAlign: 'center', color: '#94a3b8', fontWeight: '500' }}>No invigilation duties assigned. Please schedule exams first.</div>
        ));
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ maxWidth: '1200px', margin: '0 auto' }}>
            {/* Header */}
            <div style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#0f172a', letterSpacing: '-0.03em' }}>Examination <span style={{ color: '#3b82f6' }}>Planning</span></h1>
                    <p style={{ fontSize: '1.1rem', color: '#64748b', fontWeight: '500' }}>Manage schedules, invigilation, and hall tickets.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', background: 'white', border: '1px solid #e2e8f0', borderRadius: '14px', fontWeight: '700', color: '#64748b', cursor: 'pointer' }}>
                        Back to Modules
                    </button>
                    {activeTab === 'schedule' && (
                        <button onClick={handleOpenAdd} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', background: '#0f172a', border: 'none', borderRadius: '14px', fontWeight: '700', color: 'white', cursor: 'pointer', boxShadow: '0 4px 12px rgba(15, 23, 42, 0.2)' }}>
                            <Plus size={20} /> Add Exam
                        </button>
                    )}
                </div>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem', padding: '0.5rem', background: '#f1f5f9', borderRadius: '16px', width: 'fit-content' }}>
                {[
                    { id: 'schedule', label: 'Exam Schedule', icon: Calendar },
                    { id: 'hallticket', label: 'Hall Tickets', icon: FileText },
                    { id: 'seating', label: 'Seating Plans', icon: MapPin },
                    { id: 'invigilation', label: 'Invigilation', icon: Users }
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.6rem',
                            padding: '0.75rem 1.5rem',
                            borderRadius: '12px',
                            border: 'none',
                            background: activeTab === tab.id ? 'white' : 'transparent',
                            color: activeTab === tab.id ? '#0f172a' : '#64748b',
                            fontWeight: '800',
                            cursor: 'pointer',
                            boxShadow: activeTab === tab.id ? '0 4px 6px -1px rgba(0,0,0,0.05)' : 'none',
                            transition: 'all 0.2s'
                        }}
                    >
                        <tab.icon size={18} /> {tab.label}
                    </button>
                ))}
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                >
                    {activeTab === 'schedule' && <ScheduleView />}
                    {activeTab === 'hallticket' && <HallTicketView />}
                    {activeTab === 'seating' && <SeatingView />}
                    {activeTab === 'invigilation' && <InvigilationView />}
                </motion.div>
            </AnimatePresence>

            {/* Add/Edit Modal */}
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={currentExam ? "Edit Exam Details" : "Schedule New Exam"}>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', color: '#475569', fontSize: '0.9rem' }}>Subject Name</label>
                            <input
                                required
                                value={formData.subject}
                                onChange={e => setFormData({ ...formData, subject: e.target.value })}
                                placeholder="e.g. Applied Physics"
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '1rem' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', color: '#475569', fontSize: '0.9rem' }}>Code</label>
                            <input
                                required
                                value={formData.code}
                                onChange={e => setFormData({ ...formData, code: e.target.value })}
                                placeholder="e.g. 21PHY12"
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '1rem' }}
                            />
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', color: '#475569', fontSize: '0.9rem' }}>Exam Date</label>
                            <input
                                type="date"
                                required
                                value={formData.date}
                                onChange={e => setFormData({ ...formData, date: e.target.value })}
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '1rem' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', color: '#475569', fontSize: '0.9rem' }}>Time Slot</label>
                            <select
                                required
                                value={formData.time}
                                onChange={e => setFormData({ ...formData, time: e.target.value })}
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '1rem', background: 'white' }}
                            >
                                <option value="">Select Time</option>
                                <option value="09:30 - 12:30">09:30 AM - 12:30 PM (Morning)</option>
                                <option value="14:00 - 17:00">02:00 PM - 05:00 PM (Afternoon)</option>
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', color: '#475569', fontSize: '0.9rem' }}>Room No.</label>
                            <input
                                required
                                value={formData.room}
                                onChange={e => setFormData({ ...formData, room: e.target.value })}
                                placeholder="e.g. LH-204"
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '1rem' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', color: '#475569', fontSize: '0.9rem' }}>Invigilator</label>
                            <select
                                required
                                value={formData.invigilator}
                                onChange={e => setFormData({ ...formData, invigilator: e.target.value })}
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '1rem', background: 'white' }}
                            >
                                <option value="">Select Faculty</option>
                                {facultyList.map(f => <option key={f.id} value={f.name}>{f.name}</option>)}
                            </select>
                        </div>
                    </div>

                    <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                        <button type="button" onClick={() => setIsModalOpen(false)} style={{ padding: '0.8rem 1.5rem', borderRadius: '12px', border: 'none', background: '#f1f5f9', color: '#64748b', fontWeight: '700', cursor: 'pointer' }}>Cancel</button>
                        <button type="submit" style={{ padding: '0.8rem 1.5rem', borderRadius: '12px', border: 'none', background: '#0f172a', color: 'white', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Save size={18} /> Save Exam
                        </button>
                    </div>
                </form>
            </Modal>
        </motion.div>
    );
};

export default ExaminationPlanning;
