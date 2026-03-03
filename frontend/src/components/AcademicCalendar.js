import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Calendar as CalendarIcon,
    ArrowLeft,
    Info,
    Clock,
    CalendarDays,
    GraduationCap,
    AlertCircle,
    ChevronLeft,
    ChevronRight,
    Users,
    Briefcase,
    Zap,
    Edit3,
    Check,
    X,
    Layers,
    BookMarked,
    Dna,
    Trash2
} from 'lucide-react';

const AcademicCalendar = ({ onBack }) => {
    const [selectedYear, setSelectedYear] = useState(1);
    const [selectedSemester, setSelectedSemester] = useState(1);
    const [currentMonth, setCurrentMonth] = useState(new Date(2026, 0, 1));
    const [hoveredDate, setHoveredDate] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [draggedType, setDraggedType] = useState(null);

    // Filtered Semesters based on Year
    const availableSemesters = React.useMemo(() => {
        const start = (selectedYear - 1) * 2 + 1;
        return [start, start + 1];
    }, [selectedYear]);

    // Ensure selected semester is valid for the selected year
    useEffect(() => {
        if (!availableSemesters.includes(selectedSemester)) {
            setSelectedSemester(availableSemesters[0]);
        }
    }, [selectedYear, availableSemesters, selectedSemester]);

    // Jump to month based on selection
    useEffect(() => {
        const yearBase = 2026 + (selectedYear - 1);
        const monthBase = (selectedSemester % 2 !== 0) ? 0 : 7;
        setCurrentMonth(new Date(yearBase, monthBase, 1));
    }, [selectedYear, selectedSemester]);

    // Initial Master Data
    const generateDefaultData = (year, sem) => {
        const yBase = 2026 + (year - 1);
        const mBase = (sem % 2 !== 0) ? 0 : 7;
        const highlights = {};
        highlights[`${yBase}-${(mBase + 1).toString().padStart(2, '0')}-05`] = { type: 'event', label: 'Semester Start' };
        return {
            semester: [
                { label: 'Start Date', value: `${(sem % 2 !== 0) ? 'Jan' : 'Aug'} 05, ${yBase}` },
                { label: 'End Date', value: `${(sem % 2 !== 0) ? 'May' : 'Dec'} 20, ${yBase}` },
                { label: 'Reopening', value: `${(sem % 2 !== 0) ? 'Aug' : 'Jan'} 01, ${sem % 2 !== 0 ? yBase : yBase + 1}` }
            ],
            exams: [
                { label: 'Internal Test 1', value: 'Week 4' },
                { label: 'Mid-Term Exam', value: 'Week 8' },
                { label: 'Final Semester', value: 'Week 16' }
            ],
            events: [
                { label: 'Tech Day', value: 'TBA' },
                { label: 'Cultural Fest', value: 'TBA' }
            ],
            highlights
        };
    };

    const [masterData, setMasterData] = useState(() => {
        const saved = localStorage.getItem('cms_academic_calendar');
        if (saved) return JSON.parse(saved);

        const data = {};
        for (let y = 1; y <= 3; y++) {
            for (let s = 1; s <= 6; s++) {
                data[`${y}-${s}`] = generateDefaultData(y, s);
            }
        }
        return data;
    });

    useEffect(() => {
        localStorage.setItem('cms_academic_calendar', JSON.stringify(masterData));
    }, [masterData]);

    const updateMasterData = (section, newData) => {
        const key = `${selectedYear}-${selectedSemester}`;
        setMasterData(prev => ({
            ...prev,
            [key]: {
                ...prev[key],
                [section]: newData
            }
        }));
    };

    const currentContext = masterData[`${selectedYear}-${selectedSemester}`];

    // Drag and Drop Handler
    const handleDrop = () => {
        if (hoveredDate && draggedType) {
            const newHighlights = { ...currentContext.highlights };
            if (draggedType === 'clear') {
                delete newHighlights[hoveredDate];
            } else {
                const defaultLabel = legendItems.find(item => item.type === draggedType)?.label || 'Event';
                const customLabel = window.prompt(`Enter label for this ${draggedType}:`, defaultLabel);
                if (customLabel !== null) {
                    newHighlights[hoveredDate] = { type: draggedType, label: customLabel };
                }
            }
            updateMasterData('highlights', newHighlights);
        }
        setIsDragging(false);
        setDraggedType(null);
    };

    const handleClearDate = (dateStr) => {
        if (currentContext.highlights[dateStr]) {
            const newHighlights = { ...currentContext.highlights };
            delete newHighlights[dateStr];
            updateMasterData('highlights', newHighlights);
        }
    };

    // Calendar Helpers
    const getDaysInMonth = (date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    const getFirstDayOfMonth = (date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

    const handlePrevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
    const handleNextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));

    const monthName = currentMonth.toLocaleString('default', { month: 'long' });
    const yearNum = currentMonth.getFullYear();

    // Dynamic Stats Calculation
    const stats = React.useMemo(() => {
        const totalDays = getDaysInMonth(currentMonth);
        let sundays = 0;
        let holidayHighlights = 0;

        for (let d = 1; d <= totalDays; d++) {
            const date = new Date(yearNum, currentMonth.getMonth(), d);
            if (date.getDay() === 0) sundays++;

            const dateStr = `${yearNum}-${(currentMonth.getMonth() + 1).toString().padStart(2, '0')}-${d.toString().padStart(2, '0')}`;
            if (currentContext.highlights[dateStr]?.type === 'holiday') {
                holidayHighlights++;
            }
        }

        const totalHolidays = sundays + holidayHighlights;
        const workingDays = totalDays - totalHolidays;
        const efficiency = Math.round((workingDays / totalDays) * 100);

        return { totalDays, sundays, holidayHighlights, totalHolidays, workingDays, efficiency };
    }, [currentMonth, currentContext.highlights, yearNum]);

    const legendItems = [
        { color: '#ef4444', label: 'Examinations', type: 'exam', icon: AlertCircle },
        { color: '#22c55e', label: 'Holidays', type: 'holiday', icon: CalendarDays },
        { color: '#3b82f6', label: 'Academic Events', type: 'event', icon: Users },
        { color: '#eab308', label: 'Assignment Deadlines', type: 'deadline', icon: Clock },
        { color: '#94a3b8', label: 'Clear Color', type: 'clear', icon: Trash2 },
    ];

    const getColorByType = (type) => {
        switch (type) {
            case 'exam': return '#ef4444';
            case 'holiday': return '#22c55e';
            case 'event': return '#3b82f6';
            case 'deadline': return '#eab308';
            default: return 'transparent';
        }
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ width: '100%' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <motion.button
                        whileHover={{ scale: 1.05, background: '#eff6ff' }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onBack}
                        style={{
                            display: 'flex', alignItems: 'center', gap: '0.5rem',
                            background: '#f8fafc', border: '1px solid #e2e8f0',
                            color: '#1d4ed8', fontWeight: '800', cursor: 'pointer',
                            marginBottom: '1.25rem', fontSize: '0.85rem',
                            padding: '0.6rem 1.25rem', borderRadius: '12px',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        <ArrowLeft size={18} /> Back to Overview
                    </motion.button>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#0f172a', letterSpacing: '-0.03em' }}>
                        Academic <span style={{ color: '#3b82f6' }}>Calendar</span>
                    </h1>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem 1.25rem', background: '#f8fafc', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e' }} />
                    <span style={{ fontSize: '0.8rem', fontWeight: '800', color: '#475569' }}>Drag & Drop Active</span>
                </div>
            </div>

            {/* Selection Unit */}
            <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '24px', border: '1px solid #f1f5f9', marginBottom: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#e0e7ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4338ca' }}><Layers size={18} /></div>
                        <span style={{ fontSize: '0.9rem', fontWeight: '800', color: '#475569' }}>Academic Year:</span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                        {[1, 2, 3].map(year => (
                            <motion.button key={year} whileTap={{ scale: 0.95 }} onClick={() => setSelectedYear(year)} style={{ padding: '0.6rem 1.5rem', borderRadius: '12px', border: 'none', background: selectedYear === year ? '#3b82f6' : 'white', color: selectedYear === year ? 'white' : '#64748b', fontWeight: '800', fontSize: '0.85rem', cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                                Year {year}
                            </motion.button>
                        ))}
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#15803d' }}><BookMarked size={18} /></div>
                        <span style={{ fontSize: '0.9rem', fontWeight: '800', color: '#475569' }}>Semester Unit:</span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                        {availableSemesters.map(sem => (
                            <motion.button key={sem} whileTap={{ scale: 0.95 }} onClick={() => setSelectedSemester(sem)} style={{ padding: '0.6rem 1.25rem', borderRadius: '12px', border: 'none', background: selectedSemester === sem ? '#10b981' : 'white', color: selectedSemester === sem ? 'white' : '#64748b', fontWeight: '800', fontSize: '0.85rem', cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                                Semester {sem}
                            </motion.button>
                        ))}
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '2rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div style={{ background: 'white', borderRadius: '32px', padding: '2rem', border: '1px solid rgba(0,0,0,0.05)', boxShadow: '0 4px 20px rgba(0,0,0,0.02)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0f172a' }}>
                                {monthName} {yearNum} <span style={{ fontSize: '0.9rem', color: '#94a3b8', fontWeight: '600', marginLeft: '0.5rem' }}>(Y{selectedYear}-S{selectedSemester})</span>
                            </h3>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button onClick={handlePrevMonth} style={{ padding: '0.5rem', borderRadius: '10px', border: '1px solid #f1f5f9', background: 'white', cursor: 'pointer' }}><ChevronLeft size={18} /></button>
                                <button onClick={handleNextMonth} style={{ padding: '0.5rem', borderRadius: '10px', border: '1px solid #f1f5f9', background: 'white', cursor: 'pointer' }}><ChevronRight size={18} /></button>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.75rem' }}>
                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                                <div key={day} style={{ textAlign: 'center', fontSize: '0.75rem', fontWeight: '900', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{day}</div>
                            ))}
                            {Array.from({ length: getFirstDayOfMonth(currentMonth) }).map((_, i) => <div key={`empty-${i}`} />)}
                            {Array.from({ length: getDaysInMonth(currentMonth) }).map((_, i) => {
                                const day = i + 1;
                                const dateStr = `${yearNum}-${(currentMonth.getMonth() + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
                                const highlight = currentContext.highlights[dateStr];
                                return (
                                    <motion.div
                                        key={day}
                                        onMouseEnter={() => setHoveredDate(dateStr)}
                                        onMouseLeave={() => setHoveredDate(null)}
                                        onClick={() => handleClearDate(dateStr)}
                                        style={{
                                            aspectRatio: '1', borderRadius: '14px',
                                            background: highlight ? getColorByType(highlight.type) : (hoveredDate === dateStr && isDragging ? (draggedType === 'clear' ? '#f1f5f9' : `${getColorByType(draggedType)}20`) : '#f8fafc'),
                                            color: highlight ? 'white' : '#1e293b',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', fontWeight: '800', position: 'relative', cursor: 'pointer',
                                            border: (hoveredDate === dateStr && isDragging) ? `2px dashed ${draggedType === 'clear' ? '#ef4444' : getColorByType(draggedType)}` : '2px solid transparent',
                                            transition: 'background 0.2s, border 0.2s'
                                        }}
                                    >
                                        {day}
                                        {highlight && <div style={{ position: 'absolute', bottom: '10%', width: '20%', height: '2px', background: 'rgba(255,255,255,0.5)', borderRadius: '2px' }} />}
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Legend Draggable */}
                        <div style={{ marginTop: '2.5rem', display: 'flex', flexWrap: 'wrap', gap: '2rem', borderTop: '1px solid #f1f5f9', paddingTop: '2rem' }}>
                            {legendItems.map(item => (
                                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <motion.div
                                        drag
                                        dragSnapToOrigin
                                        onDragStart={() => { setIsDragging(true); setDraggedType(item.type); }}
                                        onDragEnd={handleDrop}
                                        style={{
                                            width: '24px', height: '24px', borderRadius: '8px',
                                            backgroundColor: item.color, cursor: 'grab',
                                            boxShadow: `0 4px 8px ${item.color}40`,
                                            display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
                                        }}
                                        whileDrag={{ scale: 1.2, zIndex: 100, pointerEvents: 'none' }}
                                    >
                                        {item.type === 'clear' ? <item.icon size={14} /> : <item.icon size={14} />}
                                    </motion.div>
                                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                                        <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#0f172a' }}>{item.label}</span>
                                        <span style={{ fontSize: '0.65rem', fontWeight: '600', color: '#94a3b8' }}>Drag to assign</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={{ background: 'linear-gradient(135deg, #1e293b, #0f172a)', borderRadius: '32px', padding: '2rem', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h4 style={{ fontSize: '0.9rem', fontWeight: '700', opacity: 0.6, marginBottom: '0.5rem' }}>Working Days ({monthName})</h4>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                                <span style={{ fontSize: '2.5rem', fontWeight: '900' }}>{stats.workingDays}</span>
                                <span style={{ fontSize: '1rem', fontWeight: '600', opacity: 0.5 }}>/ {stats.totalDays} days</span>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '2rem', borderLeft: '1px solid rgba(255,255,255,0.1)', paddingLeft: '2rem' }}>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '1.25rem', fontWeight: '900', color: '#22c55e' }}>{stats.totalHolidays}</div>
                                <div style={{ fontSize: '0.65rem', fontWeight: '800', opacity: 0.5, textTransform: 'uppercase' }}>Holidays</div>
                            </div>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '1.25rem', fontWeight: '900', color: '#3b82f6' }}>{stats.efficiency}%</div>
                                <div style={{ fontSize: '0.65rem', fontWeight: '800', opacity: 0.5, textTransform: 'uppercase' }}>Efficiency</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <InfoCard icon={CalendarDays} title={`Sem ${selectedSemester} Schedule`} context={`Year ${selectedYear}`} data={currentContext.semester} onSave={(newData) => updateMasterData('semester', newData)} color="#3b82f6" />
                    <InfoCard icon={GraduationCap} title="Exams Window" context="Semester Final" data={currentContext.exams} onSave={(newData) => updateMasterData('exams', newData)} color="#ef4444" />
                    <InfoCard icon={Zap} title="Context Events" context="Internal Track" data={currentContext.events} onSave={(newData) => updateMasterData('events', newData)} color="#8b5cf6" />
                </div>
            </div>
        </motion.div>
    );
};

const InfoCard = ({ icon: Icon, title, context, data, onSave, color }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [tempData, setTempData] = useState([]);
    const handleEdit = () => { setTempData([...data]); setIsEditing(true); };
    const handleCancel = () => setIsEditing(false);
    const handleSave = () => { onSave(tempData); setIsEditing(false); };
    const handleChange = (i, v) => { const n = [...tempData]; n[i].value = v; setTempData(n); };

    return (
        <div style={{ background: 'white', borderRadius: '24px', padding: '1.5rem', border: '1px solid rgba(0,0,0,0.05)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', backgroundColor: color }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: `${color}10`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: color }}><Icon size={20} /></div>
                    <div><h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#0f172a' }}>{title}</h4><span style={{ fontSize: '0.7rem', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase' }}>{context}</span></div>
                </div>
                {!isEditing ? (
                    <motion.button whileHover={{ scale: 1.1 }} onClick={handleEdit} style={{ border: 'none', background: 'transparent', color: '#64748b', cursor: 'pointer' }}><Edit3 size={16} /></motion.button>
                ) : (
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button onClick={handleCancel} style={{ border: 'none', background: '#f1f5f9', padding: '0.3rem', borderRadius: '6px', cursor: 'pointer' }}><X size={14} /></button>
                        <button onClick={handleSave} style={{ border: 'none', background: color, padding: '0.3rem', borderRadius: '6px', color: 'white', cursor: 'pointer' }}><Check size={14} /></button>
                    </div>
                )}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {(isEditing ? tempData : data).map((l, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '600' }}>{l.label}</span>
                        {isEditing ? (
                            <input value={l.value} onChange={(e) => handleChange(i, e.target.value)} style={{ flex: 0.8, fontSize: '0.8rem', padding: '0.3rem', borderRadius: '6px', border: `1px solid ${color}40`, textAlign: 'right', fontWeight: '700' }} />
                        ) : (
                            <span style={{ fontSize: '0.8rem', color: '#1e293b', fontWeight: '800' }}>{l.value}</span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AcademicCalendar;
