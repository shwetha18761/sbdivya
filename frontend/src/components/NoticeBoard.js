import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Send, Users, UserCheck, UserRound, GraduationCap, X, Calendar, Megaphone, Clock } from 'lucide-react';

const NoticeBoard = ({ user, role }) => {
    const [notices, setNotices] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [newNotice, setNewNotice] = useState({
        title: '',
        content: '',
        target: 'All', // All, HODs, Faculty, Students
        priority: 'Normal' // Normal, High, Urgent
    });

    const canPost = role === 'admin' || role === 'hod';

    useEffect(() => {
        const savedNotices = JSON.parse(localStorage.getItem('college_notices') || '[]');
        setNotices(savedNotices.reverse());
    }, []);

    const handlePostNotice = (e) => {
        e.preventDefault();
        const notice = {
            id: Date.now(),
            ...newNotice,
            sender: user?.name || 'Academic Admin',
            senderRole: role.toUpperCase(),
            date: new Date().toLocaleDateString(),
            timestamp: new Date().toLocaleString()
        };

        const updatedNotices = [notice, ...notices.reverse()];
        localStorage.setItem('college_notices', JSON.stringify(updatedNotices));
        setNotices(updatedNotices.reverse());
        setShowForm(false);
        setNewNotice({ title: '', content: '', target: 'All', priority: 'Normal' });
    };

    // Filter notices based on user role
    const displayedNotices = notices.filter(n => {
        if (role === 'admin') return true; // Admin sees all
        if (n.target === 'All') return true;
        if (n.target === 'HODs' && role === 'hod') return true;
        if (n.target === 'Faculty' && role === 'faculty') return true;
        if (n.target === 'Students' && role === 'student') return true;
        return false;
    });

    const getPriorityColor = (p) => {
        switch (p) {
            case 'Urgent': return 'var(--danger)';
            case 'High': return 'var(--warning-dark)';
            default: return 'var(--primary)';
        }
    };

    const getTargetIcon = (t) => {
        switch (t) {
            case 'HODs': return <UserCheck size={14} />;
            case 'Faculty': return <UserRound size={14} />;
            case 'Students': return <GraduationCap size={14} />;
            default: return <Users size={14} />;
        }
    };

    return (
        <div style={{ width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <div>
                    <h2 style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-main)', letterSpacing: '-0.02em' }}>
                        Official Announcements
                    </h2>
                    <p style={{ color: 'var(--text-muted)' }}>Stay updated with the latest college notices and news.</p>
                </div>
                {canPost && (
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setShowForm(true)}
                        className="btn-primary"
                        style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.9rem 1.5rem', borderRadius: '16px' }}
                    >
                        <Megaphone size={18} />
                        Post New Notice
                    </motion.button>
                )}
            </div>

            <AnimatePresence>
                {showForm && (
                    <div style={{
                        position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)',
                        backdropFilter: 'blur(8px)', zIndex: 2000, display: 'flex',
                        alignItems: 'center', justifyContent: 'center', padding: '1rem'
                    }}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="card"
                            style={{ width: '100%', maxWidth: '600px', padding: '2.5rem', position: 'relative' }}
                        >
                            <button
                                onClick={() => setShowForm(false)}
                                style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: '#f1f5f9', border: 'none', borderRadius: '50%', width: '36px', height: '36px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                                <X size={20} color="var(--text-muted)" />
                            </button>

                            <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <Megaphone className="text-primary" size={24} />
                                Broadcast Notice
                            </h3>

                            <form onSubmit={handlePostNotice}>
                                <div className="form-group">
                                    <label>Notice Title</label>
                                    <input
                                        type="text"
                                        placeholder="Enter a descriptive title..."
                                        required
                                        value={newNotice.title}
                                        onChange={e => setNewNotice({ ...newNotice, title: e.target.value })}
                                    />
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                    <div className="form-group" style={{ marginBottom: 0 }}>
                                        <label>Target Audience</label>
                                        <select
                                            style={{ width: '100%', padding: '0.75rem', borderRadius: '12px', border: '1px solid var(--border)', background: 'white' }}
                                            value={newNotice.target}
                                            onChange={e => setNewNotice({ ...newNotice, target: e.target.value })}
                                        >
                                            <option value="All">Everyone (All)</option>
                                            <option value="HODs">Department Heads (HODs)</option>
                                            <option value="Faculty">Teaching Staff (Faculty)</option>
                                            <option value="Students">College Students</option>
                                        </select>
                                    </div>
                                    <div className="form-group" style={{ marginBottom: 0 }}>
                                        <label>Priority Level</label>
                                        <select
                                            style={{ width: '100%', padding: '0.75rem', borderRadius: '12px', border: '1px solid var(--border)', background: 'white' }}
                                            value={newNotice.priority}
                                            onChange={e => setNewNotice({ ...newNotice, priority: e.target.value })}
                                        >
                                            <option value="Normal">Normal</option>
                                            <option value="High">High Priority</option>
                                            <option value="Urgent">Urgent / Important</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Notice Content</label>
                                    <textarea
                                        rows="6"
                                        placeholder="Write your detailed announcement here..."
                                        required
                                        style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border)', resize: 'none', fontFamily: 'inherit' }}
                                        value={newNotice.content}
                                        onChange={e => setNewNotice({ ...newNotice, content: e.target.value })}
                                    ></textarea>
                                </div>

                                <button type="submit" className="btn-primary w-full" style={{ marginTop: '1rem', padding: '1rem', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
                                    <Send size={18} />
                                    Publish Announcement
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(450px, 1fr))', gap: '2rem' }}>
                {displayedNotices.length === 0 ? (
                    <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '5rem', background: 'white', borderRadius: '24px', border: '1px solid var(--border)' }}>
                        <Bell size={48} style={{ color: 'var(--text-muted)', opacity: 0.2, marginBottom: '1.5rem' }} />
                        <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>No notices to show</h3>
                        <p style={{ color: 'var(--text-muted)' }}>When official notices are posted, they will appear here.</p>
                    </div>
                ) : (
                    displayedNotices.map((n) => (
                        <motion.div
                            key={n.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="card"
                            style={{ padding: '2.5rem', alignItems: 'flex-start', textAlign: 'left', background: 'white', position: 'relative' }}
                        >
                            <div style={{
                                position: 'absolute', top: '2.5rem', right: '2.5rem',
                                padding: '0.4rem 0.75rem', borderRadius: '8px',
                                backgroundColor: n.priority === 'Normal' ? '#f1f5f9' :
                                    n.priority === 'High' ? 'var(--warning-light)' : 'var(--danger-light)',
                                color: getPriorityColor(n.priority),
                                fontSize: '0.7rem', fontWeight: '800', textTransform: 'uppercase'
                            }}>
                                {n.priority}
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                                <div style={{
                                    padding: '0.4rem 0.75rem', borderRadius: '8px',
                                    backgroundColor: 'var(--primary-light)', color: 'var(--primary)',
                                    fontSize: '0.7rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.4rem'
                                }}>
                                    {getTargetIcon(n.target)}
                                    FOR: {n.target}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: '600' }}>
                                    <Clock size={12} />
                                    {n.date}
                                </div>
                            </div>

                            <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '1rem', color: 'var(--text-main)', lineHeight: '1.2' }}>
                                {n.title}
                            </h3>

                            <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '2rem', whiteSpace: 'pre-wrap' }}>
                                {n.content}
                            </p>

                            <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '1rem', width: '100%', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
                                <div style={{
                                    width: '40px', height: '40px', borderRadius: '12px',
                                    backgroundColor: '#f1f5f9', display: 'flex',
                                    alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontWeight: '800'
                                }}>
                                    {n.sender.charAt(0)}
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.875rem', fontWeight: '700', color: 'var(--text-main)' }}>{n.sender}</p>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: '600' }}>{n.senderRole}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
};

export default NoticeBoard;
