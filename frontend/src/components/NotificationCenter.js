import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, CheckCircle, Clock, Trash2, AlertCircle, BookOpen, Calendar, Award, Briefcase } from 'lucide-react';

const NotificationCenter = ({ currentUser, role }) => {
    const [notifications, setNotifications] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const [toast, setToast] = useState(null);

    // Get notification storage key based on role
    const getStorageKey = () => {
        switch (role) {
            case 'student': return 'student_notifications';
            case 'faculty': return 'faculty_notifications';
            case 'admin': return 'admin_notifications';
            case 'hod': return 'hod_notifications';
            default: return 'general_notifications';
        }
    };

    useEffect(() => {
        let lastCount = -1;

        const checkNotifications = () => {
            const storageKey = getStorageKey();
            const allNotifications = JSON.parse(localStorage.getItem(storageKey) || '[]');

            // Filter notifications for current user
            const userNotifications = role === 'admin'
                ? allNotifications
                : allNotifications.filter(n =>
                    !n.to || n.to === 'all' || n.to.toLowerCase().includes(currentUser?.toLowerCase() || '')
                );

            const currentUnread = userNotifications.filter(n => !n.read).length;

            // Show toast for new notifications
            if (lastCount !== -1 && currentUnread > lastCount) {
                const latest = userNotifications.find(n => !n.read);
                if (latest) {
                    setToast({ title: latest.title || 'New Notification', message: latest.message });
                    setTimeout(() => setToast(null), 5000);
                }
            }

            lastCount = currentUnread;
            setNotifications([...userNotifications].reverse());
        };

        checkNotifications();
        const interval = setInterval(checkNotifications, 5000);
        return () => clearInterval(interval);
    }, [currentUser, role]);

    // Initialize default notifications for each role
    useEffect(() => {
        const storageKey = getStorageKey();
        const existing = localStorage.getItem(storageKey);

        if (!existing) {
            const defaultNotifications = getDefaultNotifications(role);
            localStorage.setItem(storageKey, JSON.stringify(defaultNotifications));
        }
    }, [role]);

    const getDefaultNotifications = (userRole) => {
        const baseNotifications = {
            student: [
                {
                    id: Date.now() + 1,
                    title: 'Welcome to Student Portal',
                    message: 'Access your grades, attendance, and study materials from the dashboard.',
                    type: 'info',
                    from: 'System',
                    to: 'all',
                    timestamp: new Date().toLocaleString(),
                    read: false,
                    icon: 'info'
                },
                {
                    id: Date.now() + 2,
                    title: 'New Study Material Available',
                    message: 'Engineering Mathematics - Unit 3 notes have been uploaded by Prof. Sharma.',
                    type: 'academic',
                    from: 'Prof. Sharma',
                    to: 'all',
                    timestamp: new Date().toLocaleString(),
                    read: false,
                    icon: 'book'
                },
                {
                    id: Date.now() + 3,
                    title: 'Placement Drive Alert',
                    message: 'TCS campus recruitment drive scheduled for March 20, 2026. Register now!',
                    type: 'placement',
                    from: 'Placement Cell',
                    to: 'all',
                    timestamp: new Date().toLocaleString(),
                    read: false,
                    icon: 'briefcase'
                }
            ],
            faculty: [
                {
                    id: Date.now() + 1,
                    title: 'Welcome to Faculty Portal',
                    message: 'Manage attendance, grades, and course materials from your dashboard.',
                    type: 'info',
                    from: 'System',
                    to: 'all',
                    timestamp: new Date().toLocaleString(),
                    read: false,
                    icon: 'info'
                },
                {
                    id: Date.now() + 2,
                    title: 'Attendance Reminder',
                    message: 'Please submit attendance for Semester 5 - Section A by end of day.',
                    type: 'reminder',
                    from: 'HOD - CSE',
                    to: 'all',
                    timestamp: new Date().toLocaleString(),
                    read: false,
                    icon: 'calendar'
                },
                {
                    id: Date.now() + 3,
                    title: 'Internal Assessment Deadline',
                    message: 'Internal marks for Test 2 must be submitted by March 15, 2026.',
                    type: 'deadline',
                    from: 'Examination Cell',
                    to: 'all',
                    timestamp: new Date().toLocaleString(),
                    read: false,
                    icon: 'award'
                }
            ],
            admin: [
                {
                    id: Date.now() + 1,
                    title: 'System Status',
                    message: 'All modules are operational. Database backup completed successfully.',
                    type: 'success',
                    from: 'System',
                    to: 'all',
                    timestamp: new Date().toLocaleString(),
                    read: false,
                    icon: 'check'
                },
                {
                    id: Date.now() + 2,
                    title: 'New Faculty Registration',
                    message: 'Dr. Rajesh Kumar has been added to the Mechanical Engineering department.',
                    type: 'info',
                    from: 'HR Department',
                    to: 'all',
                    timestamp: new Date().toLocaleString(),
                    read: false,
                    icon: 'info'
                }
            ],
            hod: [
                {
                    id: Date.now() + 1,
                    title: 'Department Meeting',
                    message: 'Monthly review meeting scheduled for March 18, 2026 at 10:00 AM.',
                    type: 'meeting',
                    from: 'Principal Office',
                    to: 'all',
                    timestamp: new Date().toLocaleString(),
                    read: false,
                    icon: 'calendar'
                },
                {
                    id: Date.now() + 2,
                    title: 'Faculty Performance Review',
                    message: 'Please submit faculty performance reports by March 20, 2026.',
                    type: 'deadline',
                    from: 'Administration',
                    to: 'all',
                    timestamp: new Date().toLocaleString(),
                    read: false,
                    icon: 'award'
                }
            ]
        };

        return baseNotifications[userRole] || [];
    };

    const markAsRead = (id) => {
        const storageKey = getStorageKey();
        const allNotifications = JSON.parse(localStorage.getItem(storageKey) || '[]');
        const updated = allNotifications.map(n => n.id === id ? { ...n, read: true } : n);
        localStorage.setItem(storageKey, JSON.stringify(updated));

        const userNotifications = role === 'admin'
            ? updated
            : updated.filter(n => !n.to || n.to === 'all' || n.to.toLowerCase().includes(currentUser?.toLowerCase() || ''));
        setNotifications([...userNotifications].reverse());
    };

    const deleteNotification = (id) => {
        const storageKey = getStorageKey();
        const allNotifications = JSON.parse(localStorage.getItem(storageKey) || '[]');
        const updated = allNotifications.filter(n => n.id !== id);
        localStorage.setItem(storageKey, JSON.stringify(updated));

        const userNotifications = role === 'admin'
            ? updated
            : updated.filter(n => !n.to || n.to === 'all' || n.to.toLowerCase().includes(currentUser?.toLowerCase() || ''));
        setNotifications([...userNotifications].reverse());
    };

    const markAllAsRead = () => {
        const storageKey = getStorageKey();
        const allNotifications = JSON.parse(localStorage.getItem(storageKey) || '[]');
        const updated = allNotifications.map(n => ({ ...n, read: true }));
        localStorage.setItem(storageKey, JSON.stringify(updated));
        setNotifications([...updated].reverse());
    };

    const getNotificationIcon = (type) => {
        switch (type) {
            case 'academic':
            case 'book':
                return <BookOpen size={18} />;
            case 'calendar':
            case 'meeting':
            case 'reminder':
                return <Calendar size={18} />;
            case 'award':
            case 'deadline':
                return <Award size={18} />;
            case 'placement':
            case 'briefcase':
                return <Briefcase size={18} />;
            case 'success':
            case 'check':
                return <CheckCircle size={18} />;
            default:
                return <AlertCircle size={18} />;
        }
    };

    const getNotificationColor = (type) => {
        switch (type) {
            case 'academic':
            case 'book':
                return { bg: '#dbeafe', color: '#2563eb' };
            case 'calendar':
            case 'meeting':
            case 'reminder':
                return { bg: '#fef3c7', color: '#f59e0b' };
            case 'award':
            case 'deadline':
                return { bg: '#fce7f3', color: '#ec4899' };
            case 'placement':
            case 'briefcase':
                return { bg: '#d1fae5', color: '#10b981' };
            case 'success':
            case 'check':
                return { bg: '#d1fae5', color: '#10b981' };
            default:
                return { bg: '#f1f5f9', color: '#64748b' };
        }
    };

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <div style={{ position: 'relative' }}>
            {/* Toast Notification */}
            <AnimatePresence>
                {toast && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 100 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: '50%',
                            transform: 'translateX(-50%)',
                            zIndex: 9999,
                            backgroundColor: 'white',
                            padding: '1.25rem 2.5rem',
                            borderRadius: '20px',
                            boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)',
                            borderLeft: '5px solid #2563eb',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1.25rem',
                            minWidth: '350px'
                        }}
                    >
                        <div style={{
                            width: '45px',
                            height: '45px',
                            borderRadius: '12px',
                            backgroundColor: '#dbeafe',
                            color: '#2563eb',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <Bell size={24} fill="#2563eb" />
                        </div>
                        <div>
                            <p style={{ fontWeight: '800', fontSize: '1rem', color: '#0f172a', marginBottom: '0.25rem' }}>{toast.title}</p>
                            <p style={{ fontSize: '0.875rem', color: '#64748b' }}>{toast.message}</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Bell Icon Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    position: 'relative',
                    width: '48px',
                    height: '48px',
                    borderRadius: '16px',
                    backgroundColor: 'white',
                    border: '1px solid #e2e8f0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: unreadCount > 0 ? '#2563eb' : '#64748b',
                    boxShadow: '0 1px 3px 0 rgba(0,0,0,0.1)'
                }}
            >
                <Bell size={22} fill={unreadCount > 0 ? '#2563eb' : 'transparent'} />
                {unreadCount > 0 && (
                    <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        style={{
                            position: 'absolute',
                            top: '-5px',
                            right: '-5px',
                            backgroundColor: '#ef4444',
                            color: 'white',
                            fontSize: '0.7rem',
                            fontWeight: '800',
                            padding: '2px 6px',
                            borderRadius: '10px',
                            border: '2px solid white',
                            minWidth: '20px',
                            textAlign: 'center'
                        }}
                    >
                        {unreadCount}
                    </motion.span>
                )}
            </motion.button>

            {/* Notification Panel */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <div
                            style={{ position: 'fixed', inset: 0, zIndex: 1000 }}
                            onClick={() => setIsOpen(false)}
                        />
                        <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            style={{
                                position: 'absolute',
                                top: '60px',
                                right: 0,
                                width: '400px',
                                maxHeight: '600px',
                                backgroundColor: 'white',
                                borderRadius: '24px',
                                boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)',
                                border: '1px solid #e2e8f0',
                                zIndex: 1001,
                                overflow: 'hidden',
                                display: 'flex',
                                flexDirection: 'column'
                            }}
                        >
                            {/* Header */}
                            <div style={{ padding: '1.5rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc' }}>
                                <div>
                                    <h3 style={{ fontWeight: '800', fontSize: '1.125rem', color: '#0f172a', marginBottom: '0.25rem' }}>Notifications</h3>
                                    <p style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600' }}>
                                        {role.charAt(0).toUpperCase() + role.slice(1)} Portal
                                    </p>
                                </div>
                                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#2563eb', backgroundColor: '#dbeafe', padding: '0.25rem 0.75rem', borderRadius: '99px' }}>
                                        {unreadCount} New
                                    </span>
                                    {unreadCount > 0 && (
                                        <button
                                            onClick={markAllAsRead}
                                            style={{ fontSize: '0.7rem', fontWeight: '700', color: '#10b981', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}
                                        >
                                            Mark all read
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Notifications List */}
                            <div style={{ overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1 }}>
                                {notifications.length === 0 ? (
                                    <div style={{ padding: '3rem 1rem', textAlign: 'center', color: '#94a3b8' }}>
                                        <Bell size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                                        <p style={{ fontWeight: '600' }}>No notifications yet</p>
                                        <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>You're all caught up!</p>
                                    </div>
                                ) : (
                                    notifications.map((n) => {
                                        const colors = getNotificationColor(n.type);
                                        return (
                                            <motion.div
                                                key={n.id}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                style={{
                                                    padding: '1.25rem',
                                                    borderRadius: '16px',
                                                    backgroundColor: n.read ? 'transparent' : '#f0f7ff',
                                                    border: '1px solid',
                                                    borderColor: n.read ? '#e2e8f0' : 'rgba(37, 99, 235, 0.2)',
                                                    position: 'relative',
                                                    transition: 'all 0.2s'
                                                }}
                                            >
                                                <div style={{ display: 'flex', gap: '1rem' }}>
                                                    <div style={{
                                                        width: '40px',
                                                        height: '40px',
                                                        borderRadius: '12px',
                                                        backgroundColor: colors.bg,
                                                        color: colors.color,
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        flexShrink: 0
                                                    }}>
                                                        {getNotificationIcon(n.type)}
                                                    </div>
                                                    <div style={{ flex: 1 }}>
                                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                                            <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#2563eb', textTransform: 'uppercase' }}>
                                                                {n.from}
                                                            </span>
                                                            <button
                                                                onClick={(e) => { e.stopPropagation(); deleteNotification(n.id); }}
                                                                style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '2px' }}
                                                            >
                                                                <X size={14} />
                                                            </button>
                                                        </div>
                                                        {n.title && (
                                                            <h4 style={{ fontSize: '0.95rem', fontWeight: '800', color: '#0f172a', marginBottom: '0.5rem' }}>
                                                                {n.title}
                                                            </h4>
                                                        )}
                                                        <p style={{ fontSize: '0.85rem', color: '#475569', fontWeight: n.read ? '400' : '600', marginBottom: '0.75rem', lineHeight: '1.4' }}>
                                                            {n.message}
                                                        </p>
                                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.7rem', color: '#94a3b8' }}>
                                                                <Clock size={12} />
                                                                {n.timestamp}
                                                            </div>
                                                            {!n.read && (
                                                                <button
                                                                    onClick={() => markAsRead(n.id)}
                                                                    style={{
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                        gap: '0.4rem',
                                                                        fontSize: '0.75rem',
                                                                        fontWeight: '700',
                                                                        color: '#10b981',
                                                                        background: 'none',
                                                                        border: 'none',
                                                                        cursor: 'pointer'
                                                                    }}
                                                                >
                                                                    <CheckCircle size={14} />
                                                                    Mark Read
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        );
                                    })
                                )}
                            </div>

                            {/* Footer */}
                            {notifications.length > 0 && (
                                <div style={{ padding: '1rem', borderTop: '1px solid #e2e8f0', textAlign: 'center', background: '#f8fafc' }}>
                                    <button
                                        onClick={() => setIsOpen(false)}
                                        style={{ background: 'none', border: 'none', color: '#2563eb', fontWeight: '700', fontSize: '0.875rem', cursor: 'pointer' }}
                                    >
                                        Close Panel
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default NotificationCenter;
