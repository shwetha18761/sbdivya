import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Building2, Plus, Trash2, Edit3, Search, UserCheck } from 'lucide-react';

const DepartmentsManager = () => {
    const [departments, setDepartments] = useState(() => {
        const saved = localStorage.getItem('cms_departments');
        const defaultDepts = [
            { id: 1, name: 'Mechanical Engineering', code: 'ME' },
            { id: 2, name: 'Computer Science & Engineering', code: 'CSE' },
            { id: 3, name: 'Civil Engineering', code: 'CE' },
            { id: 4, name: 'Electrical & Electronics Engineering', code: 'EEE' },
            { id: 5, name: 'Metallurgy', code: 'MET' }
        ];
        if (!saved) return defaultDepts;
        try {
            const parsed = JSON.parse(saved);
            return Array.isArray(parsed) ? parsed : defaultDepts;
        } catch (e) {
            return defaultDepts;
        }
    });

    // Live HOD registry — re-read whenever departments change or component mounts
    const [hodRegistry, setHodRegistry] = useState(() => {
        return JSON.parse(localStorage.getItem('cms_hods') || '[]');
    });

    // Keep hodRegistry in sync with localStorage whenever it might change
    useEffect(() => {
        const sync = () => setHodRegistry(JSON.parse(localStorage.getItem('cms_hods') || '[]'));
        // Sync via storage events (cross-tab), focus events, and custom same-tab event
        window.addEventListener('storage', sync);
        window.addEventListener('focus', sync);
        window.addEventListener('hods-updated', sync);
        return () => {
            window.removeEventListener('storage', sync);
            window.removeEventListener('focus', sync);
            window.removeEventListener('hods-updated', sync);
        };
    }, []);

    useEffect(() => {
        localStorage.setItem('cms_departments', JSON.stringify(departments));
    }, [departments]);

    const BRANCH_PRESETS = [
        { name: 'Computer Science & Engineering', code: 'CSE' },
        { name: 'Mechanical Engineering', code: 'ME' },
        { name: 'Civil Engineering', code: 'CE' },
        { name: 'Electrical & Electronics Engineering', code: 'EEE' },
        { name: 'Electronics & Communication Engineering', code: 'ECE' },
        { name: 'Metallurgy', code: 'MET' },
        { name: 'Information Technology', code: 'IT' },
        { name: 'Artificial Intelligence', code: 'AI' }
    ];

    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingDept, setEditingDept] = useState(null);
    const [formData, setFormData] = useState({ name: '', code: '', branch: '' });

    // Always get ALL HODs from registry by code (live lookup — supports multiple HODs per dept)
    const getHODsFromRegistry = (deptCode) => {
        if (!deptCode) return [];
        const freshHods = JSON.parse(localStorage.getItem('cms_hods') || '[]');
        return freshHods.filter(h => h.code.toUpperCase() === deptCode.toUpperCase());
    };

    // Get all HODs matching a particular dept code (for dropdown)
    const getHODsForCode = (code) => {
        if (!code) return [];
        return hodRegistry.filter(h => h.code.toUpperCase() === code.toUpperCase());
    };

    const filteredDepts = (departments || []).filter(dept =>
        dept.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dept.code?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleOpenAdd = () => {
        setEditingDept(null);
        setFormData({ name: '', code: '', branch: '' });
        setShowModal(true);
    };

    const handleOpenEdit = (dept) => {
        setEditingDept(dept);
        setFormData({ name: dept.name, code: dept.code, branch: dept.name });
        setShowModal(true);
    };

    const handleDeleteDept = (id) => {
        if (window.confirm('Are you sure you want to delete this department?')) {
            setDepartments(departments.filter(d => d.id !== id));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingDept) {
            setDepartments(departments.map(d =>
                d.id === editingDept.id ? { ...d, name: formData.name, code: formData.code } : d
            ));
        } else {
            setDepartments([
                ...departments,
                {
                    id: Date.now(),
                    name: formData.name,
                    code: formData.code
                }
            ]);
        }
        setShowModal(false);
    };

    return (
        <div style={{ width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div style={{ position: 'relative', width: '350px' }}>
                    <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search departments..."
                        style={{
                            width: '100%',
                            padding: '0.75rem 1rem 0.75rem 2.5rem',
                            borderRadius: '12px',
                            border: '1px solid var(--border)',
                            background: 'white'
                        }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button
                    onClick={handleOpenAdd}
                    className="btn-primary"
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem' }}
                >
                    <Plus size={20} /> Add New Department
                </button>
            </div>

            <div style={{ backgroundColor: 'white', borderRadius: '24px', border: '1px solid var(--border)', overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
                            <th style={{ padding: '1.25rem 1.5rem', fontWeight: '600', color: 'var(--text-muted)' }}>Department Name</th>
                            <th style={{ padding: '1.25rem 1.5rem', fontWeight: '600', color: 'var(--text-muted)' }}>Code</th>
                            <th style={{ padding: '1.25rem 1.5rem', fontWeight: '600', color: 'var(--text-muted)' }}>Head of Department</th>
                            <th style={{ padding: '1.25rem 1.5rem', fontWeight: '600', color: 'var(--text-muted)', textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredDepts?.map((dept) => {
                            const hods = getHODsFromRegistry(dept.code) || [];
                            return (
                                <tr key={dept.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.2s' }}>
                                    <td style={{ padding: '1.25rem 1.5rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                            <div className="icon-box primary" style={{ marginBottom: 0, padding: '0.5rem' }}>
                                                <Building2 size={18} />
                                            </div>
                                            <span style={{ fontWeight: '600' }}>{dept.name}</span>
                                        </div>
                                    </td>
                                    <td style={{ padding: '1.25rem 1.5rem' }}>
                                        <span style={{ padding: '0.25rem 0.75rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' }}>
                                            {dept.code}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1.25rem 1.5rem' }}>
                                        {hods && hods.length > 0 ? (
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                                                {hods.map((hod, i) => (
                                                    <div key={hod.id || i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                                        <div style={{
                                                            width: '32px', height: '32px', borderRadius: '10px',
                                                            backgroundColor: 'var(--warning-light)', color: 'var(--warning)',
                                                            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                                                        }}>
                                                            <UserCheck size={16} />
                                                        </div>
                                                        <div>
                                                            <div style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--text-main)' }}>{hod.name}</div>
                                                            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: '500' }}>{hod.email}</div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <span style={{
                                                fontWeight: '600',
                                                color: 'var(--danger)',
                                                fontSize: '0.85rem',
                                                padding: '0.25rem 0.75rem',
                                                background: '#fff0f0',
                                                borderRadius: '8px',
                                                border: '1px dashed var(--danger)'
                                            }}>
                                                Not Assigned
                                            </span>
                                        )}
                                    </td>
                                    <td style={{ padding: '1.25rem 1.5rem', textAlign: 'right' }}>
                                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                            <button
                                                onClick={() => handleOpenEdit(dept)}
                                                style={{ border: 'none', background: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.5rem' }}>
                                                <Edit3 size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteDept(dept.id)}
                                                style={{ border: 'none', background: 'none', color: 'var(--danger)', cursor: 'pointer', padding: '0.5rem' }}>
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)'
                }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="card"
                        style={{ width: '480px', padding: '2.5rem', textAlign: 'left', alignItems: 'flex-start' }}
                    >
                        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>{editingDept ? 'Edit Department' : 'Add New Department'}</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>{editingDept ? 'Update the details for this department.' : 'Enter the details to initialize a new academic department.'}</p>

                        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                            <div className="form-group">
                                <label>Select Academic Branch</label>
                                <select
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem',
                                        borderRadius: '12px',
                                        border: '1px solid var(--border)',
                                        background: 'white',
                                        fontSize: '0.9rem',
                                        fontWeight: '600'
                                    }}
                                    value={formData.branch}
                                    onChange={(e) => {
                                        const selected = BRANCH_PRESETS.find(b => b.name === e.target.value);
                                        if (selected) {
                                            setFormData({
                                                ...formData,
                                                branch: selected.name,
                                                name: selected.name,
                                                code: selected.code
                                            });
                                        } else {
                                            setFormData({ ...formData, branch: e.target.value });
                                        }
                                    }}
                                >
                                    <option value="">-- Choose a Branch --</option>
                                    {BRANCH_PRESETS?.map(b => (
                                        <option key={b.code} value={b.name}>{b.name}</option>
                                    ))}
                                    <option value="Other">Other / Custom</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Department Name</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Mechanical Engineering"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label>Department Code</label>
                                <input
                                    type="text"
                                    placeholder="e.g. ME"
                                    required
                                    value={formData.code}
                                    onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                                />
                            </div>

                            {/* Live HOD Preview from Registry */}
                            {formData.code && (() => {
                                const matchedHods = getHODsForCode(formData.code);
                                return (
                                    <div style={{
                                        marginBottom: '1.5rem',
                                        padding: '1rem',
                                        background: matchedHods.length > 0 ? '#f0fdf4' : '#fff7ed',
                                        borderRadius: '12px',
                                        border: `1px solid ${matchedHods.length > 0 ? '#86efac' : '#fed7aa'}`
                                    }}>
                                        <div style={{ fontSize: '0.7rem', fontWeight: '800', textTransform: 'uppercase', color: matchedHods.length > 0 ? '#166534' : '#9a3412', marginBottom: '0.5rem' }}>
                                            HOD Registry — Code: {formData.code}
                                        </div>
                                        {matchedHods && matchedHods.length > 0 ? (
                                            matchedHods.map(h => (
                                                <div key={h.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 0' }}>
                                                    <div style={{
                                                        width: '36px', height: '36px', borderRadius: '10px',
                                                        backgroundColor: 'var(--warning-light)', color: 'var(--warning)',
                                                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                                                    }}>
                                                        <UserCheck size={18} />
                                                    </div>
                                                    <div>
                                                        <div style={{ fontWeight: '700', color: '#166534', fontSize: '0.9rem' }}>{h.name}</div>
                                                        <div style={{ fontSize: '0.75rem', color: '#4ade80' }}>{h.email}</div>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <p style={{ fontSize: '0.8rem', color: '#9a3412', fontWeight: '600', margin: 0 }}>
                                                No HOD found in registry for code "<strong>{formData.code}</strong>".
                                                Please add an HOD with this code in the <em>Department Heads</em> section first.
                                            </p>
                                        )}
                                    </div>
                                );
                            })()}

                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', width: '100%' }}>
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    style={{ flex: 1, padding: '0.75rem', backgroundColor: '#f1f5f9', border: 'none', borderRadius: '9999px', fontWeight: '600', color: 'var(--text-muted)' }}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="btn-primary"
                                    style={{ flex: 1, padding: '0.75rem' }}
                                >
                                    {editingDept ? 'Save Changes' : 'Create Department'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default DepartmentsManager;
