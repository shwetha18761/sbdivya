import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserCheck, Search, Mail, Phone, Building2, MapPin, X, Send, Bell, Plus, Trash2, Edit3 } from 'lucide-react';

const HODManager = ({ user, role }) => {
    const defaultHods = [
        { id: 1, name: 'Dr. Robert Brown', dept: 'Mechanical Engineering', code: 'ME', username: 'robert', pass: '1234', email: 'robert.hod@college.edu', phone: '+1 234-567-8901', office: 'Block A, Room 101', joined: '2010' },
        { id: 2, name: 'Prof. Jaffer', dept: 'Computer Science & Engineering', code: 'CSE', username: 'jaffer', pass: '1234', email: 'jaffer.hod@college.edu', phone: '+1 234-567-8902', office: 'Block C, Room 305', joined: '2018' },
        { id: 3, name: 'Dr. Michael Wilson', dept: 'Civil Engineering', code: 'CE', username: 'michael', pass: '1234', email: 'michael.hod@college.edu', phone: '+1 234-567-8903', office: 'Block B, Room 202', joined: '2015' },
        { id: 4, name: 'Dr. Emily Davis', dept: 'Electrical & Electronics Engineering', code: 'EEE', username: 'emily', pass: '1234', email: 'emily.hod@college.edu', phone: '+1 234-567-8904', office: 'Block D, Room 404', joined: '2014' },
        { id: 5, name: 'Dr. James Johnson', dept: 'Metallurgy', code: 'MET', username: 'james', pass: '1234', email: 'james.hod@college.edu', phone: '+1 234-567-8905', office: 'Block E, Room 501', joined: '2011' }
    ];

    const [hods, setHods] = useState(() => {
        const saved = localStorage.getItem('cms_hods');
        return saved ? JSON.parse(saved) : defaultHods;
    });

    useEffect(() => {
        localStorage.setItem('cms_hods', JSON.stringify(hods));
        // Notify other components in same tab (e.g. DepartmentsManager) of the update
        window.dispatchEvent(new Event('hods-updated'));
    }, [hods]);

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedHOD, setSelectedHOD] = useState(null);
    const [message, setMessage] = useState('');
    const [notification, setNotification] = useState(null);

    // Modal State
    const [showModal, setShowModal] = useState(false);
    const [editingHOD, setEditingHOD] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        dept: '',
        code: '',
        username: '',
        pass: '1234',
        email: '',
        phone: '',
        office: '',
        joined: new Date().getFullYear().toString()
    });

    const filteredHods = hods.filter(h =>
        h.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        h.dept.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSendMessage = (e) => {
        e.preventDefault();
        const newNotification = {
            id: Date.now(),
            to: selectedHOD.name,
            from: 'College Admin',
            message: message,
            timestamp: new Date().toLocaleString(),
            read: false
        };
        const existingNotifications = JSON.parse(localStorage.getItem('hod_notifications') || '[]');
        localStorage.setItem('hod_notifications', JSON.stringify([...existingNotifications, newNotification]));
        setNotification(`Message successfully sent to ${selectedHOD.name}!`);
        setSelectedHOD(null);
        setMessage('');
        setTimeout(() => setNotification(null), 4000);
    };

    const handleOpenAdd = () => {
        setEditingHOD(null);
        setFormData({
            name: '',
            dept: '',
            code: '',
            username: '',
            pass: '1234',
            email: '',
            phone: '',
            office: '',
            joined: new Date().getFullYear().toString()
        });
        setShowModal(true);
    };

    const handleOpenEdit = (hod, e) => {
        e.stopPropagation();
        setEditingHOD(hod);
        setFormData({ ...hod });
        setShowModal(true);
    };

    const handleDeleteHOD = (id, e) => {
        e.stopPropagation();
        if (window.confirm('Are you sure you want to delete this HOD record?')) {
            setHods(hods.filter(h => h.id !== id));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingHOD) {
            setHods(hods.map(h => h.id === editingHOD.id ? { ...formData, id: h.id } : h));
        } else {
            const newHOD = {
                ...formData,
                id: Date.now()
            };
            setHods([...hods, newHOD]);
        }
        setShowModal(false);
    };

    return (
        <div style={{ width: '100%' }}>
            <AnimatePresence>
                {notification && (
                    <motion.div
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 20 }}
                        exit={{ opacity: 0, y: -50 }}
                        style={{
                            position: 'fixed', top: 0, left: '50%', transform: 'translateX(-50%)',
                            backgroundColor: 'white', padding: '1rem 2rem', borderRadius: '16px',
                            boxShadow: 'var(--shadow-xl)', borderLeft: '4px solid var(--success)',
                            display: 'flex', alignItems: 'center', gap: '1rem', zIndex: 2000
                        }}
                    >
                        <Bell size={20} color="var(--success)" />
                        <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>{notification}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <div style={{ position: 'relative', width: '350px' }}>
                    <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search HOD name or department..."
                        style={{
                            width: '100%',
                            padding: '0.75rem 1rem 0.75rem 2.5rem',
                            borderRadius: '12px',
                            border: '1px solid var(--border)',
                            background: 'white',
                            fontSize: '0.9rem',
                            fontWeight: '600'
                        }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {role === 'admin' && (
                    <button
                        onClick={handleOpenAdd}
                        className="btn-primary"
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', borderRadius: '16px' }}
                    >
                        <Plus size={20} /> Add HOD
                    </button>
                )}
            </div>

            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '2rem' }}>
                {filteredHods.map((h) => (
                    <motion.div
                        key={h.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="card"
                        style={{ alignItems: 'flex-start', textAlign: 'left', padding: '2rem', background: 'white', position: 'relative', cursor: 'pointer' }}
                        onClick={() => setSelectedHOD(h)}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '1.5rem' }}>
                            <div style={{
                                padding: '0.4rem 1rem', background: 'var(--primary-light)',
                                color: 'var(--primary)', borderRadius: '99px', fontSize: '0.75rem', fontWeight: '800'
                            }}>
                                ID: {h.code}-HOD
                            </div>
                            {role === 'admin' && (
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <button
                                        onClick={(e) => handleOpenEdit(h, e)}
                                        style={{ border: 'none', background: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.25rem' }}>
                                        <Edit3 size={18} />
                                    </button>
                                    <button
                                        onClick={(e) => handleDeleteHOD(h.id, e)}
                                        style={{ border: 'none', background: 'none', color: 'var(--danger)', cursor: 'pointer', padding: '0.25rem' }}>
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            )}
                        </div>

                        <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem', width: '100%' }}>
                            <div style={{
                                width: '80px', height: '80px', borderRadius: '20px',
                                backgroundColor: 'var(--warning-light)', color: 'var(--warning)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                boxShadow: '0 8px 16px rgba(245, 158, 11, 0.1)'
                            }}>
                                <UserCheck size={40} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '0.25rem', color: 'var(--text-main)' }}>{h.name}</h3>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: '600' }}>
                                    <Building2 size={14} />
                                    <span>{h.dept}</span>
                                </div>
                            </div>
                        </div>

                        {/* Credentials Section */}
                        <div style={{
                            width: '100%',
                            marginBottom: '1.5rem',
                            padding: '1rem',
                            background: '#f8fafc',
                            borderRadius: '12px',
                            display: 'flex',
                            gap: '2rem',
                            border: '1px solid #f1f5f9'
                        }}>
                            <div>
                                <span style={{ fontSize: '0.7rem', fontWeight: '800', color: 'var(--primary)', textTransform: 'uppercase', display: 'block' }}>Username</span>
                                <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>{h.username}</span>
                            </div>
                            <div>
                                <span style={{ fontSize: '0.7rem', fontWeight: '800', color: 'var(--primary)', textTransform: 'uppercase', display: 'block' }}>Password</span>
                                <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>{h.pass}</span>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', width: '100%', padding: '1.5rem', background: '#f8fafc', borderRadius: '16px' }}>
                            <div style={{ gridColumn: 'span 2' }}>
                                <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Email Address</label>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: '600' }}>
                                    <Mail size={14} color="var(--primary)" /> {h.email}
                                </div>
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Contact</label>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: '600' }}>
                                    <Phone size={14} color="var(--primary)" /> {h.phone}
                                </div>
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Office</label>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: '600' }}>
                                    <MapPin size={14} color="var(--primary)" /> {h.office}
                                </div>
                            </div>
                        </div>

                        <button
                            className="btn-primary"
                            style={{ width: '100%', marginTop: '1.5rem', padding: '0.8rem', borderRadius: '12px' }}
                        >
                            Contact HOD
                        </button>
                    </motion.div>
                ))}
            </div>

            {/* Add / Edit Modal */}
            <AnimatePresence>
                {showModal && (
                    <div style={{
                        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1500
                    }}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="card"
                            style={{ width: '600px', padding: 0, overflow: 'hidden' }}
                        >
                            <div style={{ background: 'var(--primary)', padding: '2rem', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <h2 style={{ fontSize: '1.5rem', fontWeight: '800' }}>{editingHOD ? 'Edit HOD' : 'Add New HOD'}</h2>
                                    <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>Fill in the details below</p>
                                </div>
                                <button onClick={() => setShowModal(false)} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer' }}>
                                    <X size={18} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} style={{ padding: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div className="form-group" style={{ gridColumn: 'span 2' }}>
                                    <label>Full Name</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. Dr. John Smith"
                                        value={formData.name}
                                        onChange={(e) => {
                                            // Allow only letters, spaces, dots, hyphens (no digits)
                                            const val = e.target.value.replace(/[^a-zA-Z .'-]/g, '');
                                            setFormData({ ...formData, name: val });
                                        }}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Department</label>
                                    <input type="text" required value={formData.dept} onChange={(e) => setFormData({ ...formData, dept: e.target.value })} />
                                </div>
                                <div className="form-group">
                                    <label>Dept Code (e.g. CSE)</label>
                                    <input type="text" required value={formData.code} onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })} />
                                </div>
                                <div className="form-group">
                                    <label>Username</label>
                                    <input type="text" required value={formData.username} onChange={(e) => setFormData({ ...formData, username: e.target.value })} />
                                </div>
                                <div className="form-group">
                                    <label>Password</label>
                                    <input type="text" required value={formData.pass} onChange={(e) => setFormData({ ...formData, pass: e.target.value })} />
                                </div>
                                <div className="form-group">
                                    <label>Email Address</label>
                                    <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                                </div>
                                <div className="form-group">
                                    <label>Phone Number <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '500' }}>(10 digits)</span></label>
                                    <input
                                        type="text"
                                        required
                                        maxLength={10}
                                        pattern="[0-9]{10}"
                                        title="Please enter exactly 10 digits"
                                        placeholder="e.g. 9876543210"
                                        value={formData.phone}
                                        onChange={(e) => {
                                            // Only allow digits, max 10
                                            const val = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
                                            setFormData({ ...formData, phone: val });
                                        }}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Office Location</label>
                                    <input type="text" required value={formData.office} onChange={(e) => setFormData({ ...formData, office: e.target.value })} />
                                </div>
                                <div className="form-group">
                                    <label>Joining Year</label>
                                    <input
                                        type="text"
                                        required
                                        maxLength={4}
                                        placeholder="e.g. 2023"
                                        value={formData.joined}
                                        onChange={(e) => {
                                            // Allow only digits
                                            const val = e.target.value.replace(/[^0-9]/g, '');
                                            setFormData({ ...formData, joined: val });
                                        }}
                                    />
                                </div>

                                <div style={{ gridColumn: 'span 2', display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                    <button type="button" onClick={() => setShowModal(false)} className="btn-secondary" style={{ flex: 1 }}>Cancel</button>
                                    <button type="submit" className="btn-primary" style={{ flex: 2 }}>{editingHOD ? 'Update Registry' : 'Confirm Addition'}</button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Contact Modal */}
            <AnimatePresence>
                {selectedHOD && !showModal && (
                    <div style={{
                        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1500
                    }}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="card"
                            style={{ width: '500px', padding: '0', overflow: 'hidden', alignItems: 'stretch' }}
                        >
                            <div style={{ background: 'var(--primary)', padding: '2rem', color: 'white', position: 'relative' }}>
                                <button
                                    onClick={() => setSelectedHOD(null)}
                                    style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                >
                                    <X size={18} />
                                </button>
                                <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                                    <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'white', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <UserCheck size={32} />
                                    </div>
                                    <div>
                                        <h2 style={{ fontSize: '1.25rem', fontWeight: '800' }}>Contact {selectedHOD.name}</h2>
                                        <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>HOD, {selectedHOD.dept}</p>
                                    </div>
                                </div>
                            </div>

                            <div style={{ padding: '2rem', textAlign: 'left' }}>
                                <form onSubmit={handleSendMessage}>
                                    <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                                        <label style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase' }}>To Address</label>
                                        <p style={{ fontWeight: '600', marginTop: '0.25rem' }}>{selectedHOD.email}</p>
                                    </div>

                                    <div className="form-group">
                                        <label>Your Message / Query</label>
                                        <textarea
                                            rows="5"
                                            placeholder="Type your official message here..."
                                            required
                                            style={{
                                                width: '100%',
                                                padding: '1rem',
                                                borderRadius: '12px',
                                                border: '1px solid var(--border)',
                                                fontFamily: 'inherit',
                                                resize: 'none',
                                                marginTop: '0.5rem'
                                            }}
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                        ></textarea>
                                    </div>

                                    <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                                        <button
                                            type="button"
                                            onClick={() => setSelectedHOD(null)}
                                            style={{ flex: 1, padding: '0.8rem', background: '#f1f5f9', border: 'none', borderRadius: '12px', fontWeight: '700', color: 'var(--text-muted)', cursor: 'pointer' }}
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            className="btn-primary"
                                            style={{ flex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}
                                        >
                                            <Send size={18} /> Send Notification
                                        </button>
                                    </div>
                                </form>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '1.5rem', textAlign: 'center' }}>
                                    A copy of this notification will be automatically sent to the <strong>College Administration (Admin)</strong>.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default HODManager;
