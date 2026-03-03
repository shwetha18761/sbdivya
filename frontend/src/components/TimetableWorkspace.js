import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowLeft,
    Plus,
    Clock,
    User,
    MapPin,
    Trash2,
    Edit3,
    Calendar,
    Users,
    Save,
    X,
    ChevronDown,
    Activity,
    BookOpen
} from 'lucide-react';

const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    return (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(8px)' }} />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} style={{ position: 'relative', background: 'white', borderRadius: '32px', width: '100%', maxWidth: '600px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', overflow: 'hidden' }}>
                <div style={{ padding: '2rem', background: '#1E3A8A', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: '900' }}>{title}</h3>
                    <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: '0.5rem', borderRadius: '12px', cursor: 'pointer' }}><X size={20} /></button>
                </div>
                <div style={{ padding: '2rem' }}>{children}</div>
            </motion.div>
        </div>
    );
};

const TimetableWorkspace = ({ onBack, role }) => {
    const [activeTab, setActiveTab] = useState('schedule');
    const [selectedSem, setSelectedSem] = useState(1);
    const [selectedSection, setSelectedSection] = useState('A');

    const [facultyList] = useState(() => {
        const saved = localStorage.getItem('cms_faculty');
        return saved ? JSON.parse(saved) : [];
    });

    const [schedule, setSchedule] = useState(() => {
        const saved = localStorage.getItem('college_timetable');
        if (saved) return JSON.parse(saved);

        return [
            // Semester 1 - Section A
            { id: 1, sem: 1, section: 'A', day: 'Mon', period: 1, subject: 'Engineering Maths-I', faculty: 'Dr. Sharma', room: 'L-101', type: 'Theory' },
            { id: 2, sem: 1, section: 'A', day: 'Mon', period: 2, subject: 'Applied Science', faculty: 'Prof. Verma', room: 'Lab-1', type: 'Lab' },
            { id: 3, sem: 1, section: 'A', day: 'Tue', period: 1, subject: 'Comm. Skills', faculty: 'Mr. John', room: 'L-102', type: 'Theory' },
            { id: 4, sem: 1, section: 'A', day: 'Wed', period: 3, subject: 'Engg. Graphics', faculty: 'Mr. Patil', room: 'Drawing Hall', type: 'Theory' },

            // Semester 3 - Section A
            { id: 5, sem: 3, section: 'A', day: 'Mon', period: 1, subject: 'Data Structures', faculty: 'Venkatesh K.', room: 'L-302', type: 'Theory' },
            { id: 6, sem: 3, section: 'A', day: 'Mon', period: 3, subject: 'Digital Logic', faculty: 'Sunita M.', room: 'L-301', type: 'Theory' },
            { id: 7, sem: 3, section: 'A', day: 'Tue', period: 1, subject: 'DS Lab', faculty: 'Venkatesh K.', room: 'CP Lab-1', type: 'Lab' },
            { id: 8, sem: 3, section: 'A', day: 'Tue', period: 2, subject: 'DS Lab', faculty: 'Venkatesh K.', room: 'CP Lab-1', type: 'Lab' },

            // Semester 5 - Section A
            { id: 9, sem: 5, section: 'A', day: 'Mon', period: 1, subject: 'Software Engg.', faculty: 'Anitha R.', room: 'L-501', type: 'Theory' },
            { id: 10, sem: 5, section: 'A', day: 'Mon', period: 2, subject: 'Computer Networks', faculty: 'Suresh B.', room: 'L-502', type: 'Theory' }
        ];
    });

    React.useEffect(() => {
        localStorage.setItem('college_timetable', JSON.stringify(schedule));
    }, [schedule]);

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const periods = [1, 2, 3, 4, 5, 6, 7, 8];
    const timings = [
        "09:00 - 10:00", "10:00 - 11:00", "11:00 - 12:00", "12:00 - 13:00",
        "13:00 - 14:00", "14:00 - 15:00", "15:00 - 16:00", "16:00 - 17:00"
    ];

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({ day: 'Mon', period: 1, subject: '', faculty: '', room: '', type: 'Theory' });

    const handleAddPeriod = () => {
        setFormData({ day: 'Mon', period: 1, subject: '', faculty: '', room: '', type: 'Theory' });
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Conflict Detection Engine
        const conflict = schedule.find(s =>
            s.day === formData.day &&
            s.period === formData.period &&
            (s.faculty === formData.faculty || s.room === formData.room)
        );

        if (conflict) {
            const reason = conflict.faculty === formData.faculty
                ? `Faculty ${formData.faculty} is already assigned to ${conflict.subject} (Sem ${conflict.sem})`
                : `Room ${formData.room} is already occupied by Sem ${conflict.sem} - ${conflict.subject}`;

            alert(`⚠️ SCHEDULER CONFLICT:\n\n${reason}\n\nPlease choose a different time slot or resource.`);
            return;
        }

        setSchedule([...schedule, {
            ...formData,
            id: Date.now(),
            sem: selectedSem,
            section: selectedSection
        }]);
        setIsModalOpen(false);
    };

    const handleDelete = (id) => {
        if (window.confirm('Remove this class period?')) {
            setSchedule(schedule.filter(s => s.id !== id));
        }
    };

    // Filtered schedule for currently selected Sem and Section
    const currentSchedule = schedule.filter(s => s.sem === selectedSem && s.section === selectedSection);
    const getEntry = (day, period) => currentSchedule.find(s => s.day === day && s.period === period);

    // Dynamic View Components
    const FacultyLoadView = () => {
        const loadMap = {};
        schedule.forEach(s => {
            if (!loadMap[s.faculty]) loadMap[s.faculty] = { theory: 0, lab: 0, subjects: new Set() };
            if (s.type === 'Theory') loadMap[s.faculty].theory += 1;
            else loadMap[s.faculty].lab += 1;
            loadMap[s.faculty].subjects.add(s.subject);
        });

        return (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {Object.entries(loadMap).map(([name, data]) => (
                    <motion.div key={name} whileHover={{ y: -5 }} style={{ background: 'white', padding: '2rem', borderRadius: '24px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <div style={{ width: '50px', height: '50px', borderRadius: '15px', background: '#DBEAFE', color: '#1E3A8A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900' }}>{name.charAt(0)}</div>
                            <div>
                                <h4 style={{ fontWeight: '900', color: '#1E3A8A' }}>{name}</h4>
                                <p style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '700' }}>Academic Faculty</p>
                            </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '16px', textAlign: 'center' }}>
                                <div style={{ fontSize: '1.25rem', fontWeight: '900', color: '#1E3A8A' }}>{data.theory}h</div>
                                <div style={{ fontSize: '0.65rem', color: '#64748b', fontWeight: '800', textTransform: 'uppercase' }}>Theory</div>
                            </div>
                            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '16px', textAlign: 'center' }}>
                                <div style={{ fontSize: '1.25rem', fontWeight: '900', color: '#3b82f6' }}>{data.lab}h</div>
                                <div style={{ fontSize: '0.65rem', color: '#64748b', fontWeight: '800', textTransform: 'uppercase' }}>Lab</div>
                            </div>
                        </div>
                        <div style={{ fontSize: '0.8rem', color: '#475569', fontWeight: '700' }}>
                            Assigned Subjects: <span style={{ color: '#1E3A8A' }}>{Array.from(data.subjects).join(', ')}</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        );
    };

    const RoomAllocationView = () => {
        const roomMap = {};
        schedule.forEach(s => {
            if (!roomMap[s.room]) roomMap[s.room] = [];
            roomMap[s.room].push(s);
        });

        return (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
                {Object.entries(roomMap).map(([room, sessions]) => (
                    <motion.div key={room} whileHover={{ y: -5 }} style={{ background: 'white', padding: '2rem', borderRadius: '24px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <MapPin size={20} color="#3b82f6" />
                                <h4 style={{ fontWeight: '900', color: '#1E3A8A' }}>{room}</h4>
                            </div>
                            <span style={{ fontSize: '0.7rem', fontWeight: '800', padding: '0.4rem 0.8rem', borderRadius: '10px', background: room.includes('Lab') ? '#DBEAFE' : '#f1f5f9', color: room.includes('Lab') ? '#2563EB' : '#475569' }}>{room.includes('Lab') ? 'PRACTICAL HALL' : 'THEORY ROOM'}</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {sessions.filter(s => s.sem === selectedSem).map(s => (
                                <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: '#f8fafc', borderRadius: '12px', borderLeft: '4px solid #3b82f6' }}>
                                    <div>
                                        <div style={{ fontSize: '0.8rem', fontWeight: '800', color: '#1E3A8A' }}>{s.subject}</div>
                                        <div style={{ fontSize: '0.65rem', fontWeight: '700', color: '#64748b' }}>{s.day} | Period {s.period}</div>
                                    </div>
                                    <div style={{ fontSize: '0.75rem', fontWeight: '900', color: '#3b82f6' }}>Sec {s.section}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        );
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} style={{ width: '100%' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', background: '#1E3A8A', padding: '2.5rem', borderRadius: '24px', color: 'white' }}>
                <div>
                    <motion.button whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.1)' }} whileTap={{ scale: 0.95 }} onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', fontWeight: '800', cursor: 'pointer', marginBottom: '1.25rem', fontSize: '0.85rem', padding: '0.6rem 1.25rem', borderRadius: '12px' }}><ArrowLeft size={18} /> Back to Modules</motion.button>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '900', color: 'white' }}>Timetable <span style={{ color: '#60a5fa' }}>Console</span></h1>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <select value={selectedSem} onChange={e => setSelectedSem(parseInt(e.target.value))} style={{ padding: '0.75rem 1.25rem', background: '#2563EB', color: 'white', border: 'none', borderRadius: '16px', fontWeight: '800', fontSize: '0.9rem', cursor: 'pointer' }}>
                        {[1, 2, 3, 4, 5, 6].map(s => <option key={s} value={s}>Semester {s}</option>)}
                    </select>
                    <select value={selectedSection} onChange={e => setSelectedSection(e.target.value)} style={{ padding: '0.75rem 1.25rem', background: '#2563EB', color: 'white', border: 'none', borderRadius: '16px', fontWeight: '800', fontSize: '0.9rem', cursor: 'pointer' }}>
                        {['A', 'B', 'C'].map(s => <option key={s} value={s}>Section {s}</option>)}
                    </select>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
                {[
                    { id: 'schedule', title: 'Class Schedule', icon: Calendar },
                    { id: 'faculty', title: 'Faculty Load', icon: Users },
                    { id: 'rooms', title: 'Room Allocation', icon: MapPin }
                ].map(tab => (
                    <motion.button key={tab.id} onClick={() => setActiveTab(tab.id)} whileHover={{ y: -4 }} whileTap={{ scale: 0.95 }} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem 1.5rem', borderRadius: '20px', border: 'none', background: activeTab === tab.id ? '#2563EB' : 'white', color: activeTab === tab.id ? 'white' : '#64748b', fontWeight: '800', fontSize: '0.9rem', cursor: 'pointer', boxShadow: activeTab === tab.id ? '0 10px 20px rgba(37, 99, 235, 0.2)' : '0 4px 10px rgba(0,0,0,0.02)' }}><tab.icon size={20} />{tab.title}</motion.button>
                ))}
            </div>

            {/* Dynamic Content */}
            <AnimatePresence mode="wait">
                {activeTab === 'schedule' ? (
                    <motion.div key="schedule-grid" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} style={{ background: 'white', borderRadius: '32px', padding: '2.5rem', border: '1px solid rgba(0,0,0,0.05)', overflowX: 'auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: '900', color: '#0f172a' }}>Weekly Grid: Sem {selectedSem} | Section {selectedSection}</h2>
                            {(role === 'admin' || role === 'hod') && (
                                <motion.button onClick={handleAddPeriod} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.85rem 1.75rem', background: '#1E3A8A', color: 'white', borderRadius: '14px', border: 'none', fontWeight: '800', cursor: 'pointer' }}><Plus size={20} /> Add Period</motion.button>
                            )}
                        </div>

                        <div style={{ minWidth: '1000px' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '120px repeat(6, 1fr)', gap: '1rem', marginBottom: '1rem' }}>
                                <div />
                                {days.map(day => (
                                    <div key={day} style={{ textAlign: 'center', padding: '1rem', background: '#f8fafc', borderRadius: '16px', fontWeight: '900', color: '#1E3A8A', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{day}</div>
                                ))}
                            </div>

                            {periods.map((pNum, pIdx) => (
                                <div key={pNum} style={{ display: 'grid', gridTemplateColumns: '120px repeat(6, 1fr)', gap: '1rem', marginBottom: '1rem' }}>
                                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: '#f1f5f9', borderRadius: '16px', padding: '1rem' }}>
                                        <span style={{ fontSize: '0.75rem', fontWeight: '900', color: '#64748b' }}>Period {pNum}</span>
                                        <span style={{ fontSize: '0.65rem', fontWeight: '700', color: '#94a3b8' }}>{timings[pIdx]}</span>
                                    </div>
                                    {days.map(day => {
                                        const entry = getEntry(day, pNum);
                                        return (
                                            <motion.div key={`${day}-${pNum}`} whileHover={entry ? { scale: 1.02, y: -2 } : {}} style={{ background: entry ? (entry.type === 'Lab' ? '#DBEAFE' : '#f8fafc') : 'rgba(0,0,0,0.02)', borderRadius: '20px', padding: '1.25rem', border: entry ? (entry.type === 'Lab' ? '2px solid #3b82f6' : '1px solid #e2e8f0') : '1px dashed #e2e8f0', minHeight: '120px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', cursor: entry ? 'pointer' : 'default', position: 'relative' }}>
                                                {entry ? (
                                                    <>
                                                        <div>
                                                            <div style={{ fontSize: '0.9rem', fontWeight: '900', color: '#1E3A8A', marginBottom: '0.25rem' }}>{entry.subject}</div>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: '#64748b', fontWeight: '700' }}><User size={12} /> {entry.faculty}</div>
                                                        </div>
                                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.7rem', color: '#3b82f6', fontWeight: '800', background: 'white', padding: '0.3rem 0.6rem', borderRadius: '8px' }}><MapPin size={10} /> {entry.room}</div>
                                                            {(role === 'admin' || role === 'hod') && (
                                                                <button onClick={(e) => { e.stopPropagation(); handleDelete(entry.id); }} style={{ background: 'none', border: 'none', color: '#EF4444', padding: '0.3rem', borderRadius: '6px', cursor: 'pointer', opacity: 0.6 }}><Trash2 size={14} /></button>
                                                            )}
                                                        </div>
                                                    </>
                                                ) : (
                                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', opacity: 0.2 }}><Plus size={24} color="#64748b" /></div>
                                                )}
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ) : activeTab === 'faculty' ? (
                    <motion.div key="faculty-view" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                        <FacultyLoadView />
                    </motion.div>
                ) : (
                    <motion.div key="room-view" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                        <RoomAllocationView />
                    </motion.div>
                )}
            </AnimatePresence>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Class Period">
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.85rem', fontWeight: '800', color: '#475569' }}>Day of Week</label>
                            <select value={formData.day} onChange={e => setFormData({ ...formData, day: e.target.value })} style={{ padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '0.9rem', fontWeight: '600', background: 'white' }}>
                                {days.map(d => <option key={d}>{d}</option>)}
                            </select>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.85rem', fontWeight: '800', color: '#475569' }}>Period Number</label>
                            <select value={formData.period} onChange={e => setFormData({ ...formData, period: parseInt(e.target.value) })} style={{ padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '0.9rem', fontWeight: '600', background: 'white' }}>
                                {periods.map(p => <option key={p}>{p}</option>)}
                            </select>
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.85rem', fontWeight: '800', color: '#475569' }}>Subject Name</label>
                        <input required value={formData.subject} onChange={e => setFormData({ ...formData, subject: e.target.value })} placeholder="e.g. Thermodynamics" style={{ padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '0.9rem', fontWeight: '600' }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.85rem', fontWeight: '800', color: '#475569' }}>Faculty</label>
                            <select required value={formData.faculty} onChange={e => setFormData({ ...formData, faculty: e.target.value })} style={{ padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '0.9rem', fontWeight: '600', background: 'white' }}>
                                <option value="">Select Faculty</option>
                                {facultyList.map(f => <option key={f.id} value={f.name}>{f.name}</option>)}
                            </select>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.85rem', fontWeight: '800', color: '#475569' }}>Room/Lab</label>
                            <input required value={formData.room} onChange={e => setFormData({ ...formData, room: e.target.value })} placeholder="e.g. Room 302" style={{ padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '0.9rem', fontWeight: '600' }} />
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.85rem', fontWeight: '800', color: '#475569' }}>Session Type</label>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            {['Theory', 'Lab'].map(t => (
                                <button key={t} type="button" onClick={() => setFormData({ ...formData, type: t })} style={{ flex: 1, padding: '0.75rem', borderRadius: '12px', border: formData.type === t ? '2px solid #2563EB' : '1px solid #e2e8f0', background: formData.type === t ? '#DBEAFE' : 'white', color: formData.type === t ? '#2563EB' : '#64748b', fontWeight: '800', cursor: 'pointer' }}>{t}</button>
                            ))}
                        </div>
                    </div>
                    <motion.button whileHover={{ scale: 1.02, background: '#1E3A8A' }} whileTap={{ scale: 0.98 }} type="submit" style={{ marginTop: '1rem', padding: '1.25rem', background: '#2563EB', color: 'white', border: 'none', borderRadius: '16px', fontWeight: '800', fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}><Save size={20} /> Assign to Timetable</motion.button>
                </form>
            </Modal>
        </motion.div>
    );
};
export default TimetableWorkspace;
