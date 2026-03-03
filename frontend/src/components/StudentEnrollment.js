import React, { useState, useEffect } from 'react';
import { STUDENTS } from '../utils/studentData';
import { motion, AnimatePresence } from 'framer-motion';
import {
    UserPlus,
    Users,
    Search,
    Edit3,
    Trash2,
    Save,
    X,
    Filter,
    CheckCircle,
    User,
    CreditCard
} from 'lucide-react';
import { getAllowedDepartments } from '../utils/deptUtils';

const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    return (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(8px)' }} />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} style={{ position: 'relative', background: 'white', borderRadius: '24px', width: '100%', maxWidth: '600px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', overflow: 'hidden' }}>
                <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0f172a' }}>{title}</h3>
                    <button onClick={onClose} style={{ background: '#f1f5f9', border: 'none', color: '#64748b', padding: '0.5rem', borderRadius: '10px', cursor: 'pointer' }}><X size={18} /></button>
                </div>
                <div style={{ padding: '2rem' }}>{children}</div>
            </motion.div>
        </div>
    );
};

const StudentEnrollment = ({ onBack, user, role }) => {
    const defaultStudents = STUDENTS.map(s => ({
        id: s.id,
        name: s.name,
        usn: s.usn,
        dept: 'CSE',
        sem: '2nd',
        section: s.section,
        email: `${s.name.toLowerCase().replace(/\s+/g, '.')}@sgp.edu`
    }));

    const [students, setStudents] = useState(() => {
        const saved = localStorage.getItem('college_students');
        return saved ? JSON.parse(saved) : defaultStudents;
    });

    useEffect(() => {
        localStorage.setItem('college_students', JSON.stringify(students));
    }, [students]);

    const [searchTerm, setSearchTerm] = useState('');
    const [deptFilter, setDeptFilter] = useState('All');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingStudent, setEditingStudent] = useState(null);
    const [formData, setFormData] = useState({ name: '', usn: '', dept: '', sem: '', section: '', email: '' });

    const departments = getAllowedDepartments(user, role);

    const handleOpenAdd = () => {
        setEditingStudent(null);
        setFormData({ name: '', usn: '', dept: departments[0] || '', sem: '1st', section: 'A', email: '' });
        setIsModalOpen(true);
    };

    const handleOpenEdit = (student) => {
        setEditingStudent(student);
        setFormData({ ...student });
        setIsModalOpen(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to remove this student record?')) {
            setStudents(students.filter(s => s.id !== id));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingStudent) {
            setStudents(students.map(s => s.id === editingStudent.id ? { ...formData, id: editingStudent.id } : s));
        } else {
            setStudents([...students, { ...formData, id: Date.now() }]);
        }
        setIsModalOpen(false);
    };

    const filteredStudents = students.filter(s =>
        (deptFilter === 'All' || s.dept === deptFilter) &&
        (s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.usn.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ maxWidth: '1200px', margin: '0 auto' }}>
            {/* Header */}
            <div style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#0f172a', letterSpacing: '-0.03em' }}>Student <span style={{ color: '#3b82f6' }}>Enrollment</span></h1>
                    <p style={{ fontSize: '1.1rem', color: '#64748b', fontWeight: '500' }}>Manage admissions, section allocation, and registry.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button onClick={onBack} style={{ padding: '0.75rem 1.5rem', background: 'white', border: '1px solid #e2e8f0', borderRadius: '14px', fontWeight: '700', color: '#64748b', cursor: 'pointer' }}>Back to Modules</button>
                    <button onClick={handleOpenAdd} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', background: '#0f172a', border: 'none', borderRadius: '14px', fontWeight: '700', color: 'white', cursor: 'pointer', boxShadow: '0 4px 12px rgba(15, 23, 42, 0.2)' }}>
                        <UserPlus size={20} /> New Admission
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                <div style={{ position: 'relative', flex: 1, minWidth: '300px' }}>
                    <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                    <input
                        type="text"
                        placeholder="Search by Name or USN..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ width: '100%', padding: '0.85rem 1rem 0.85rem 2.8rem', borderRadius: '14px', border: '1px solid #e2e8f0', outline: 'none', fontSize: '0.95rem' }}
                    />
                </div>
                <select
                    value={deptFilter}
                    onChange={(e) => setDeptFilter(e.target.value)}
                    style={{ padding: '0.85rem 1.5rem', borderRadius: '14px', border: '1px solid #e2e8f0', outline: 'none', fontSize: '0.95rem', background: 'white', minWidth: '200px' }}
                >
                    <option value="All">All Departments</option>
                    {departments.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
            </div>

            {/* Student List */}
            <div style={{ background: 'white', borderRadius: '24px', border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                            <th style={{ padding: '1.5rem', fontWeight: '700', color: '#64748b', fontSize: '0.8rem', textTransform: 'uppercase' }}>Student Identity</th>
                            <th style={{ padding: '1.5rem', fontWeight: '700', color: '#64748b', fontSize: '0.8rem', textTransform: 'uppercase' }}>Department</th>
                            <th style={{ padding: '1.5rem', fontWeight: '700', color: '#64748b', fontSize: '0.8rem', textTransform: 'uppercase' }}>Academic Status</th>
                            <th style={{ padding: '1.5rem', textAlign: 'right', fontWeight: '700', color: '#64748b', fontSize: '0.8rem', textTransform: 'uppercase' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredStudents.length > 0 ? filteredStudents.map(student => (
                            <tr key={student.id} style={{ borderBottom: '1px solid #f1f5f9', transition: 'background 0.2s' }}>
                                <td style={{ padding: '1.25rem 1.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6', fontWeight: '800' }}>
                                            {student.name.charAt(0)}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: '800', color: '#0f172a' }}>{student.name}</div>
                                            <div style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600' }}>{student.usn}</div>
                                        </div>
                                    </div>
                                </td>
                                <td style={{ padding: '1.25rem 1.5rem', fontWeight: '600', color: '#334155' }}>
                                    {student.dept}
                                </td>
                                <td style={{ padding: '1.25rem 1.5rem' }}>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <span style={{ padding: '0.3rem 0.8rem', background: '#f0f9ff', color: '#0369a1', borderRadius: '8px', fontSize: '0.8rem', fontWeight: '700' }}>{student.sem} Sem</span>
                                        <span style={{ padding: '0.3rem 0.8rem', background: '#f0fdf4', color: '#15803d', borderRadius: '8px', fontSize: '0.8rem', fontWeight: '700' }}>Sec {student.section}</span>
                                    </div>
                                </td>
                                <td style={{ padding: '1.25rem 1.5rem', textAlign: 'right' }}>
                                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                        <button onClick={() => handleOpenEdit(student)} style={{ padding: '0.5rem', borderRadius: '8px', border: '1px solid #e2e8f0', background: 'white', color: '#3b82f6', cursor: 'pointer' }}><Edit3 size={16} /></button>
                                        <button onClick={() => handleDelete(student.id)} style={{ padding: '0.5rem', borderRadius: '8px', border: '1px solid #e2e8f0', background: 'white', color: '#ef4444', cursor: 'pointer' }}><Trash2 size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        )) : (
                            <tr><td colSpan="4" style={{ padding: '3rem', textAlign: 'center', color: '#94a3b8', fontWeight: '500' }}>No students found matching your criteria.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingStudent ? "Update Student Record" : "New Student Admission"}>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem', fontWeight: '700', color: '#475569', fontSize: '0.9rem' }}><User size={14} /> Full Name</label>
                            <input required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="e.g. John Doe" style={{ width: '100%', padding: '0.8rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '1rem' }} />
                        </div>
                        <div>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem', fontWeight: '700', color: '#475569', fontSize: '0.9rem' }}><CreditCard size={14} /> USN / Roll No</label>
                            <input required value={formData.usn} onChange={e => setFormData({ ...formData, usn: e.target.value })} placeholder="e.g. 1CR21CS001" style={{ width: '100%', padding: '0.8rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '1rem' }} />
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', color: '#475569', fontSize: '0.9rem' }}>Department</label>
                        <select required value={formData.dept} onChange={e => setFormData({ ...formData, dept: e.target.value })} style={{ width: '100%', padding: '0.8rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '1rem', background: 'white' }}>
                            <option value="">Select Department</option>
                            {departments.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', color: '#475569', fontSize: '0.9rem' }}>Semester</label>
                            <select required value={formData.sem} onChange={e => setFormData({ ...formData, sem: e.target.value })} style={{ width: '100%', padding: '0.8rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '1rem', background: 'white' }}>
                                {['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'].map(s => <option key={s} value={s}>{s} Sem</option>)}
                            </select>
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', color: '#475569', fontSize: '0.9rem' }}>Section</label>
                            <select required value={formData.section} onChange={e => setFormData({ ...formData, section: e.target.value })} style={{ width: '100%', padding: '0.8rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '1rem', background: 'white' }}>
                                <option value="A">Section A</option>
                                <option value="B">Section B</option>
                                <option value="C">Section C</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', color: '#475569', fontSize: '0.9rem' }}>Email Address</label>
                        <input type="email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} placeholder="student@college.edu" style={{ width: '100%', padding: '0.8rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '1rem' }} />
                    </div>

                    <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                        <button type="button" onClick={() => setIsModalOpen(false)} style={{ padding: '0.8rem 1.5rem', borderRadius: '12px', border: 'none', background: '#f1f5f9', color: '#64748b', fontWeight: '700', cursor: 'pointer' }}>Cancel</button>
                        <button type="submit" style={{ padding: '0.8rem 1.5rem', borderRadius: '12px', border: 'none', background: '#0f172a', color: 'white', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Save size={18} /> {editingStudent ? 'Update Record' : 'Enroll Student'}
                        </button>
                    </div>
                </form>
            </Modal>
        </motion.div>
    );
};

export default StudentEnrollment;
