import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowLeft,
    BookOpen,
    Building2,
    Layers,
    Hash,
    Plus,
    Search,
    Edit3,
    Trash2,
    Check,
    X,
    ChevronRight,
    GraduationCap,
    LayoutGrid,
    Subtitles,
    Eye,
    Save
} from 'lucide-react';

// Reusable Modal Component
const Modal = ({ isOpen, onClose, title, children }) => (
    <AnimatePresence>
        {isOpen && (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(8px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    zIndex: 1000, padding: '1rem'
                }}
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    style={{
                        background: 'white', borderRadius: '32px', padding: '2.5rem',
                        width: '100%', maxWidth: '500px', position: 'relative',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
                    }}
                    onClick={e => e.stopPropagation()}
                >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: '900', color: '#1E3A8A' }}>{title}</h3>
                        <motion.button
                            whileHover={{ rotate: 90, background: '#f1f5f9' }}
                            onClick={onClose}
                            style={{ background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer', padding: '0.5rem', borderRadius: '50%' }}
                        >
                            <X size={24} />
                        </motion.button>
                    </div>
                    {children}
                </motion.div>
            </motion.div>
        )}
    </AnimatePresence>
);

const CourseManagementWorkspace = ({ onBack, role = 'admin' }) => {
    const [activeTab, setActiveTab] = useState('courses');

    const tabs = [
        { id: 'courses', title: 'Courses & Programs', icon: GraduationCap, color: '#3b82f6' },
        { id: 'departments', title: 'Departments & Branches', icon: Building2, color: '#10b981' },
        { id: 'subjects', title: 'Semester Subjects', icon: BookOpen, color: '#8b5cf6' },
        { id: 'credits', title: 'Codes & Credits', icon: Hash, color: '#f59e0b' }
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{ width: '100%' }}
        >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', background: '#1E3A8A', padding: '2.5rem', borderRadius: '24px', color: 'white' }}>
                <div>
                    <motion.button
                        whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.1)' }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onBack}
                        style={{
                            display: 'flex', alignItems: 'center', gap: '0.5rem',
                            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.2)',
                            color: 'white', fontWeight: '800', cursor: 'pointer',
                            marginBottom: '1.25rem', fontSize: '0.85rem',
                            padding: '0.6rem 1.25rem', borderRadius: '12px',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        <ArrowLeft size={18} /> Back to Modules
                    </motion.button>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '900', color: 'white', letterSpacing: '-0.03em' }}>
                        Course <span style={{ color: '#60a5fa' }}>Management</span>
                    </h1>
                </div>
                <div style={{ padding: '0.75rem 1.25rem', background: '#2563EB', color: 'white', borderRadius: '16px', fontWeight: '800', fontSize: '0.9rem', boxShadow: '0 8px 16px rgba(0, 0, 0, 0.2)' }}>
                    Polytechnic Console v1.0
                </div>
            </div>

            {/* Navigation Tabs */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
                {tabs?.map((tab) => (
                    <motion.button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.95 }}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            padding: '1rem 1.5rem',
                            borderRadius: '20px',
                            border: 'none',
                            background: activeTab === tab.id ? tab.color : 'white',
                            color: activeTab === tab.id ? 'white' : '#64748b',
                            fontWeight: '800',
                            fontSize: '0.9rem',
                            cursor: 'pointer',
                            boxShadow: activeTab === tab.id
                                ? `0 10px 20px ${tab.color}30`
                                : '0 4px 10px rgba(0,0,0,0.02)',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        <tab.icon size={20} />
                        {tab.title}
                    </motion.button>
                ))}
            </div>

            {/* Workspace Area */}
            <div style={{ background: 'white', borderRadius: '32px', padding: '2.5rem', border: '1px solid rgba(0,0,0,0.05)', boxShadow: '0 4px 25px rgba(0,0,0,0.02)' }}>
                <AnimatePresence mode="wait">
                    {activeTab === 'courses' && <CoursesView key="courses" role={role} />}
                    {activeTab === 'departments' && <DepartmentsView key="departments" role={role} />}
                    {activeTab === 'subjects' && <SubjectsView key="subjects" role={role} />}
                    {activeTab === 'credits' && <CreditsView key="credits" role={role} />}
                </AnimatePresence>
            </div>
        </motion.div>
    );
};

const CoursesView = ({ role }) => {
    const [courses, setCourses] = useState(() => {
        const saved = localStorage.getItem('cms_courses');
        const defaultCourses = [
            { id: 1, name: 'Diploma in Computer Science Engineering', code: 'DCSE01', duration: '3 Years (6 Semesters)', intake: 60, students: 58 },
            { id: 2, name: 'Diploma in Metallurgy Engineering', code: 'DMET01', duration: '3 Years (6 Semesters)', intake: 60, students: 52 },
            { id: 3, name: 'Diploma in Mechanical Engineering', code: 'DME01', duration: '3 Years (6 Semesters)', intake: 60, students: 60 },
            { id: 4, name: 'Diploma in Civil Engineering', code: 'DCE01', duration: '3 Years (6 Semesters)', intake: 60, students: 48 },
            { id: 5, name: 'Diploma in Electrical Engineering', code: 'DEE01', duration: '3 Years (6 Semesters)', intake: 60, students: 55 }
        ];
        if (!saved) return defaultCourses;
        try {
            const parsed = JSON.parse(saved);
            return Array.isArray(parsed) ? parsed : defaultCourses;
        } catch (e) {
            return defaultCourses;
        }
    });

    React.useEffect(() => {
        localStorage.setItem('cms_courses', JSON.stringify(courses));
    }, [courses]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCourse, setEditingCourse] = useState(null);
    const [formData, setFormData] = useState({ name: '', code: '', duration: '3 Years (6 Semesters)', intake: 60, students: 0 });

    const handleOpenAddModal = () => {
        setEditingCourse(null);
        setFormData({ name: '', code: '', duration: '3 Years (6 Semesters)', intake: 60, students: 0 });
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (course) => {
        setEditingCourse(course);
        setFormData({ ...course });
        setIsModalOpen(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this course?')) {
            setCourses(courses.filter(c => c.id !== id));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingCourse) {
            setCourses(courses.map(c => c.id === editingCourse.id ? { ...formData, id: c.id } : c));
        } else {
            setCourses([...courses, { ...formData, id: Date.now() }]);
        }
        setIsModalOpen(false);
    };

    return (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <div>
                    <h2 style={{ fontSize: '1.75rem', fontWeight: '900', color: '#000000', marginBottom: '0.5rem' }}>Courses and Programs Offered</h2>
                    <p style={{ color: '#475569', fontWeight: '600' }}>Manage diploma programs and institutional configurations.</p>
                </div>
                {(role === 'admin' || role === 'hod') && (
                    <motion.button
                        onClick={handleOpenAddModal}
                        whileHover={{ scale: 1.05, background: '#1d4ed8' }}
                        whileTap={{ scale: 0.95 }}
                        style={{
                            display: 'flex', alignItems: 'center', gap: '0.5rem',
                            padding: '0.85rem 1.75rem', background: '#2563EB',
                            color: 'white', borderRadius: '14px', border: 'none',
                            fontWeight: '800', cursor: 'pointer',
                            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)'
                        }}>
                        <Plus size={20} /> Add New Course
                    </motion.button>
                )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100%, 1fr))', gap: '1.25rem' }}>
                {courses?.map(course => (
                    <motion.div
                        key={course.id}
                        whileHover={{ y: -4 }}
                        style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            padding: '1.75rem', background: '#DBEAFE', borderRadius: '24px',
                            border: '1px solid #bfdbfe', boxShadow: '0 4px 6px rgba(0,0,0,0.02)'
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                            <div style={{ width: '56px', height: '56px', borderRadius: '14px', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563EB', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
                                <GraduationCap size={28} />
                            </div>
                            <div>
                                <h4 style={{ fontSize: '1.2rem', fontWeight: '900', color: '#000000' }}>{course.name}</h4>
                                <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                                    <span style={{ fontSize: '0.85rem', color: '#000000', fontWeight: '700' }}>Code: <span style={{ color: '#2563EB' }}>{course.code}</span></span>
                                    <span style={{ fontSize: '0.85rem', color: '#000000', fontWeight: '700' }}>Duration: {course.duration}</span>
                                    <span style={{ fontSize: '0.85rem', color: '#000000', fontWeight: '700' }}>Intake: {course.intake} Students</span>
                                </div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                            <div style={{ textAlign: 'center', minWidth: '100px' }}>
                                <div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#22C55E' }}>{course.students}</div>
                                <div style={{ fontSize: '0.65rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase' }}>Active Students</div>
                            </div>
                            <div style={{ display: 'flex', gap: '0.75rem' }}>
                                <motion.button whileHover={{ scale: 1.1 }} style={{ padding: '0.65rem', borderRadius: '10px', border: 'none', background: 'white', color: '#64748b', cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}><Eye size={18} /></motion.button>
                                {(role === 'admin' || role === 'hod') && (
                                    <>
                                        <motion.button
                                            onClick={() => handleOpenEditModal(course)}
                                            whileHover={{ scale: 1.1 }} style={{ padding: '0.65rem', borderRadius: '10px', border: 'none', background: '#FACC15', color: '#000000', cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}><Edit3 size={18} /></motion.button>
                                        <motion.button
                                            onClick={() => handleDelete(course.id)}
                                            whileHover={{ scale: 1.1 }} style={{ padding: '0.65rem', borderRadius: '10px', border: 'none', background: '#EF4444', color: 'white', cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}><Trash2 size={18} /></motion.button>
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingCourse ? 'Edit Course' : 'Add New Course'}
            >
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.85rem', fontWeight: '800', color: '#475569' }}>Course Name</label>
                        <input
                            required
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g. Diploma in AI & Robotics"
                            style={{ padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '0.9rem', fontWeight: '600' }}
                        />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.85rem', fontWeight: '800', color: '#475569' }}>Course Code</label>
                            <input
                                required
                                value={formData.code}
                                onChange={e => setFormData({ ...formData, code: e.target.value })}
                                placeholder="e.g. DAIR01"
                                style={{ padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '0.9rem', fontWeight: '600' }}
                            />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.85rem', fontWeight: '800', color: '#475569' }}>Intake Capacity</label>
                            <input
                                type="number"
                                required
                                value={formData.intake}
                                onChange={e => setFormData({ ...formData, intake: parseInt(e.target.value) })}
                                style={{ padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '0.9rem', fontWeight: '600' }}
                            />
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.85rem', fontWeight: '800', color: '#475569' }}>Duration</label>
                        <select
                            value={formData.duration}
                            onChange={e => setFormData({ ...formData, duration: e.target.value })}
                            style={{ padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '0.9rem', fontWeight: '600', background: 'white' }}
                        >
                            <option>3 Years (6 Semesters)</option>
                            <option>2 Years (4 Semesters)</option>
                            <option>1 Year (2 Semesters)</option>
                        </select>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.02, background: '#1E3A8A' }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        style={{ marginTop: '1rem', padding: '1rem', background: '#2563EB', color: 'white', border: 'none', borderRadius: '14px', fontWeight: '800', fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}
                    >
                        <Save size={20} /> {editingCourse ? 'Save Changes' : 'Create Course'}
                    </motion.button>
                </form>
            </Modal>
        </motion.div >
    );
};

const DepartmentsView = ({ role }) => {
    const [departments, setDepartments] = useState(() => {
        const saved = localStorage.getItem('cms_departments');
        const defaultDepts = [
            { id: 1, name: 'Department of Computer Science Engineering', branches: ['Software Dev', 'Networking', 'Web Tech'], head: 'Prof. Anjali Devi' },
            { id: 2, name: 'Department of Mechanical Engineering', branches: ['Production', 'Automobile', 'CAD/CAM'], head: 'Prof. Rajesh Kumar' },
            { id: 3, name: 'Department of Civil Engineering', branches: ['Construction', 'Surveying', 'Hydraulics'], head: 'Prof. S. Somanna' },
            { id: 4, name: 'Department of Metallurgy Engineering', branches: ['Extractive', 'Physical Metallurgy', 'Foundry'], head: 'Prof. Arun Kumar' }
        ];
        if (!saved) return defaultDepts;
        try {
            const parsed = JSON.parse(saved);
            return Array.isArray(parsed) ? parsed.map(d => ({ ...d, branches: d.branches || [] })) : defaultDepts;
        } catch (e) {
            return defaultDepts;
        }
    });

    React.useEffect(() => {
        localStorage.setItem('cms_departments', JSON.stringify(departments));
    }, [departments]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingDept, setEditingDept] = useState(null);
    const [formData, setFormData] = useState({ name: '', head: '', branches: [] });
    const [newBranch, setNewBranch] = useState('');

    const handleOpenAddModal = () => {
        setEditingDept(null);
        setFormData({ name: '', head: '', branches: [] });
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (dept) => {
        setEditingDept(dept);
        setFormData({ ...dept });
        setIsModalOpen(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this department?')) {
            setDepartments(departments.filter(d => d.id !== id));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingDept) {
            setDepartments(departments.map(d => d.id === editingDept.id ? { ...formData, id: d.id } : d));
        } else {
            setDepartments([...departments, { ...formData, id: Date.now() }]);
        }
        setIsModalOpen(false);
    };

    const addBranch = () => {
        if (newBranch.trim()) {
            if (formData.branches.includes(newBranch.trim())) {
                alert('Branch already exists');
                return;
            }
            setFormData({ ...formData, branches: [...formData.branches, newBranch.trim()] });
            setNewBranch('');
        }
    };

    const removeBranch = (branchToRemove) => {
        setFormData({ ...formData, branches: formData.branches.filter(b => b !== branchToRemove) });
    };

    return (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h2 style={{ fontSize: '1.75rem', fontWeight: '900', color: '#000000', marginBottom: '0.5rem' }}>Departments and Branches</h2>
                    <p style={{ color: '#475569', fontWeight: '600' }}>Organize institutional structure and departmental heads.</p>
                </div>
                {(role === 'admin' || role === 'hod') && (
                    <motion.button
                        onClick={handleOpenAddModal}
                        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', background: '#2563EB', color: 'white', borderRadius: '12px', border: 'none', fontWeight: '800', cursor: 'pointer' }}>
                        <Plus size={18} /> Add Department
                    </motion.button>
                )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
                {departments.map((dept) => (
                    <motion.div key={dept.id} whileHover={{ y: -4 }} style={{ padding: '2rem', background: '#DBEAFE', borderRadius: '24px', border: '1px solid #bfdbfe', boxShadow: '0 4px 10px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1E3A8A', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                                <Building2 size={24} />
                            </div>
                            <h4 style={{ fontSize: '1.1rem', fontWeight: '900', color: '#000000' }}>{dept.name}</h4>
                        </div>
                        <div>
                            <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#475569', textTransform: 'uppercase', marginBottom: '1rem', display: 'block', letterSpacing: '0.05em' }}>Specialized Branches</span>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                {dept.branches?.map(branch => (
                                    <span key={branch} style={{ padding: '0.5rem 1rem', background: 'white', color: '#1E3A8A', borderRadius: '10px', fontSize: '0.75rem', fontWeight: '800', border: '1px solid #bfdbfe' }}>{branch}</span>
                                ))}
                            </div>
                        </div>
                        <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px solid #bfdbfe', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563EB', fontWeight: '900', fontSize: '0.8rem', border: '2px solid #2563EB' }}>{(dept.head ? dept.head.charAt(dept.head.indexOf(' ') + 1) : '?')}</div>
                                <div>
                                    <div style={{ fontSize: '0.9rem', fontWeight: '900', color: '#000000' }}>{dept.head}</div>
                                    <div style={{ fontSize: '0.7rem', fontWeight: '800', color: '#475569', textTransform: 'uppercase' }}>HOD</div>
                                </div>
                            </div>
                            {(role === 'admin' || role === 'hod') && (
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <button onClick={() => handleOpenEditModal(dept)} style={{ padding: '0.5rem', borderRadius: '8px', border: 'none', background: '#FACC15', color: 'black', cursor: 'pointer' }}><Edit3 size={16} /></button>
                                    <button onClick={() => handleDelete(dept.id)} style={{ padding: '0.5rem', borderRadius: '8px', border: 'none', background: '#EF4444', color: 'white', cursor: 'pointer' }}><Trash2 size={16} /></button>
                                </div>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingDept ? 'Edit Department' : 'Add Department'}
            >
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.85rem', fontWeight: '800', color: '#475569' }}>Department Name</label>
                        <input
                            required
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g. Dept. of Marine Engineering"
                            style={{ padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '0.9rem', fontWeight: '600' }}
                        />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.85rem', fontWeight: '800', color: '#475569' }}>Head of Department (HOD)</label>
                        <input
                            required
                            value={formData.head}
                            onChange={e => setFormData({ ...formData, head: e.target.value })}
                            placeholder="e.g. Prof. John Doe"
                            style={{ padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '0.9rem', fontWeight: '600' }}
                        />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.85rem', fontWeight: '800', color: '#475569' }}>Specialized Branches</label>
                        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                            <input
                                value={newBranch}
                                onChange={e => setNewBranch(e.target.value)}
                                placeholder="Add branch..."
                                style={{ flex: 1, padding: '0.75rem', borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '0.85rem' }}
                                onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), addBranch())}
                            />
                            <button type="button" onClick={addBranch} style={{ padding: '0.75rem', background: '#2563EB', color: 'white', borderRadius: '10px', border: 'none', cursor: 'pointer' }}><Plus size={18} /></button>
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                            {formData.branches?.map(branch => (
                                <span key={branch} style={{ padding: '0.4rem 0.8rem', background: '#f1f5f9', color: '#1E3A8A', borderRadius: '8px', fontSize: '0.75rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    {branch}
                                    <X size={14} style={{ cursor: 'pointer' }} onClick={() => removeBranch(branch)} />
                                </span>
                            ))}
                        </div>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.02, background: '#1E3A8A' }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        style={{ marginTop: '1rem', padding: '1rem', background: '#2563EB', color: 'white', border: 'none', borderRadius: '14px', fontWeight: '800', fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}
                    >
                        <Save size={20} /> {editingDept ? 'Save Changes' : 'Create Department'}
                    </motion.button>
                </form>
            </Modal>
        </motion.div >
    );
};

const SubjectsView = ({ role }) => {
    const [selectedSem, setSelectedSem] = useState(1);
    const [subjects, setSubjects] = useState(() => {
        const saved = localStorage.getItem('cms_subjects');
        const defaultSubjects = [
            // Semester 1
            { id: 1, sem: 1, name: 'Communication Skills - I', code: 'DCSE101', type: 'Mandatory', credits: 4 },
            { id: 2, sem: 1, name: 'Engineering Mathematics - I', code: 'DCSE102', type: 'Mandatory', credits: 4 },
            { id: 3, sem: 1, name: 'Applied Science', code: 'DCSE103', type: 'Mandatory', credits: 4 },
            { id: 4, sem: 1, name: 'Engineering Graphics', code: 'DCSE104', type: 'Technical', credits: 4 },
            // Semester 2
            { id: 5, sem: 2, name: 'Communication Skills - II', code: 'DCSE201', type: 'Mandatory', credits: 4 },
            { id: 6, sem: 2, name: 'Engineering Mathematics - II', code: 'DCSE202', type: 'Mandatory', credits: 4 },
            { id: 7, sem: 2, name: 'Applied Science - II', code: 'DCSE203', type: 'Mandatory', credits: 4 },
            { id: 8, sem: 2, name: 'Workshop Practice', code: 'DCSE204', type: 'Technical', credits: 4 },
            // ... truncated for brevity, use real defaults
            { id: 9, sem: 3, name: 'Data Structures', code: 'DCSE301', type: 'Technical', credits: 5 },
            { id: 10, sem: 3, name: 'Digital Logic Design', code: 'DCSE302', type: 'Technical', credits: 4 },
            { id: 11, sem: 3, name: 'Computer Architecture', code: 'DCSE303', type: 'Technical', credits: 4 },
            { id: 12, sem: 4, name: 'Database Management Systems', code: 'DCSE401', type: 'Technical', credits: 5 },
            { id: 13, sem: 4, name: 'Operating Systems', code: 'DCSE402', type: 'Technical', credits: 4 },
            { id: 14, sem: 4, name: 'OOPs with Java', code: 'DCSE403', type: 'Technical', credits: 5 },
            { id: 15, sem: 5, name: 'Software Engineering', code: 'DCSE501', type: 'Technical', credits: 4 },
            { id: 16, sem: 5, name: 'Computer Networks', code: 'DCSE502', type: 'Technical', credits: 4 },
            { id: 17, sem: 5, name: 'Industrial Training', code: 'DCSE503', type: 'Practical', credits: 10 },
            { id: 18, sem: 6, name: 'Management & Ethics', code: 'DCSE601', type: 'Mandatory', credits: 3 },
            { id: 19, sem: 6, name: 'Cloud Computing', code: 'DCSE602', type: 'Technical', credits: 4 },
            { id: 20, sem: 6, name: 'Major Project', code: 'DCSE603', type: 'Practical', credits: 12 }
        ];
        if (!saved) return defaultSubjects;
        try {
            const parsed = JSON.parse(saved);
            return Array.isArray(parsed) ? parsed : defaultSubjects;
        } catch (e) {
            return defaultSubjects;
        }
    });

    React.useEffect(() => {
        localStorage.setItem('cms_subjects', JSON.stringify(subjects));
    }, [subjects]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingSubject, setEditingSubject] = useState(null);
    const [formData, setFormData] = useState({ name: '', code: '', type: 'Technical', credits: 4 });

    const filteredSubjects = subjects.filter(s => s.sem === selectedSem);

    const handleOpenAddModal = () => {
        setEditingSubject(null);
        setFormData({ name: '', code: '', type: 'Technical', credits: 4 });
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (subject) => {
        setEditingSubject(subject);
        setFormData({ ...subject });
        setIsModalOpen(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Delete this subject?')) {
            setSubjects(subjects.filter(s => s.id !== id));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingSubject) {
            setSubjects(subjects.map(s => s.id === editingSubject.id ? { ...formData, id: s.id } : s));
        } else {
            setSubjects([...subjects, { ...formData, id: Date.now(), sem: selectedSem }]);
        }
        setIsModalOpen(false);
    };

    return (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <div>
                    <h2 style={{ fontSize: '1.75rem', fontWeight: '900', color: '#000000', marginBottom: '0.5rem' }}>Semester Subjects</h2>
                    <p style={{ color: '#475569', fontWeight: '600' }}>Manage curriculum for all 6 semesters.</p>
                </div>
                {(role === 'admin' || role === 'hod') && (
                    <motion.button
                        onClick={handleOpenAddModal}
                        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.85rem 1.75rem', background: '#2563EB', color: 'white', borderRadius: '14px', border: 'none', fontWeight: '800', cursor: 'pointer' }}>
                        <Plus size={20} /> Add Subject
                    </motion.button>
                )}
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                {[1, 2, 3, 4, 5, 6].map(sem => (
                    <motion.button
                        key={sem}
                        onClick={() => setSelectedSem(sem)}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        style={{
                            padding: '0.75rem 1.5rem',
                            borderRadius: '12px',
                            border: 'none',
                            background: selectedSem === sem ? '#2563EB' : 'white',
                            color: selectedSem === sem ? 'white' : '#64748b',
                            fontWeight: '800',
                            fontSize: '0.85rem',
                            cursor: 'pointer',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        Semester {sem}
                    </motion.button>
                ))}
            </div>

            <div style={{ background: '#f8fafc', borderRadius: '24px', overflow: 'hidden', border: '1px solid #e2e8f0' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: '#f1f5f9' }}>
                            <th style={{ padding: '1.25rem', fontSize: '0.8rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase' }}>Subject Name</th>
                            <th style={{ padding: '1.25rem', fontSize: '0.8rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase' }}>Subject Code</th>
                            <th style={{ padding: '1.25rem', fontSize: '0.8rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase' }}>Type</th>
                            <th style={{ padding: '1.25rem', fontSize: '0.8rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase' }}>Credits</th>
                            {(role === 'admin' || role === 'hod') && (
                                <th style={{ padding: '1.25rem', fontSize: '0.8rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase' }}>Actions</th>
                            )}
                        </tr>
                    </thead>
                    <tbody>
                        {filteredSubjects?.map(subject => (
                            <tr key={subject.id} style={{ borderBottom: '1px solid #e2e8f0', background: 'white' }}>
                                <td style={{ padding: '1.25rem', fontWeight: '800', color: '#000000' }}>{subject.name}</td>
                                <td style={{ padding: '1.25rem', fontWeight: '700', color: '#2563EB' }}>{subject.code}</td>
                                <td style={{ padding: '1.25rem' }}>
                                    <span style={{ padding: '0.4rem 0.8rem', borderRadius: '8px', background: subject.type === 'Mandatory' ? '#f1f5f9' : '#DBEAFE', color: subject.type === 'Mandatory' ? '#64748b' : '#2563EB', fontSize: '0.75rem', fontWeight: '800' }}>{subject.type}</span>
                                </td>
                                <td style={{ padding: '1.25rem', fontWeight: '800', color: '#000000' }}>{subject.credits}</td>
                                {(role === 'admin' || role === 'hod') && (
                                    <td style={{ padding: '1.25rem' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button onClick={() => handleOpenEditModal(subject)} style={{ padding: '0.5rem', borderRadius: '8px', border: 'none', background: '#FACC15', color: 'black', cursor: 'pointer' }}><Edit3 size={16} /></button>
                                            <button onClick={() => handleDelete(subject.id)} style={{ padding: '0.5rem', borderRadius: '8px', border: 'none', background: '#EF4444', color: 'white', cursor: 'pointer' }}><Trash2 size={16} /></button>
                                        </div>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingSubject ? 'Edit Subject' : `Add Subject (Sem ${selectedSem})`}
            >
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.85rem', fontWeight: '800', color: '#475569' }}>Subject Name</label>
                        <input
                            required
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g. Database Systems"
                            style={{ padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '0.9rem', fontWeight: '600' }}
                        />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.85rem', fontWeight: '800', color: '#475569' }}>Subject Code</label>
                            <input
                                required
                                value={formData.code}
                                onChange={e => setFormData({ ...formData, code: e.target.value })}
                                placeholder="e.g. DCSE301"
                                style={{ padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '0.9rem', fontWeight: '600' }}
                            />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.85rem', fontWeight: '800', color: '#475569' }}>Credits</label>
                            <input
                                type="number"
                                required
                                value={formData.credits}
                                onChange={e => setFormData({ ...formData, credits: parseInt(e.target.value) })}
                                style={{ padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '0.9rem', fontWeight: '600' }}
                            />
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.85rem', fontWeight: '800', color: '#475569' }}>Subject Type</label>
                        <select
                            value={formData.type}
                            onChange={e => setFormData({ ...formData, type: e.target.value })}
                            style={{ padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '0.9rem', fontWeight: '600', background: 'white' }}
                        >
                            <option>Technical</option>
                            <option>Mandatory</option>
                            <option>Elective</option>
                            <option>Lab</option>
                        </select>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.02, background: '#1E3A8A' }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        style={{ marginTop: '1rem', padding: '1rem', background: '#2563EB', color: 'white', border: 'none', borderRadius: '14px', fontWeight: '800', fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}
                    >
                        <Save size={20} /> {editingSubject ? 'Update Subject' : `Add to Semester ${selectedSem}`}
                    </motion.button>
                </form>
            </Modal>
        </motion.div >
    );
};

const CreditsView = () => {
    return (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: '900', color: '#000000', marginBottom: '0.5rem' }}>Subject Codes and Credits</h2>
            <p style={{ color: '#475569', fontWeight: '600', marginBottom: '3rem' }}>Define credit values and coding conventions for polytechnic courses.</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem' }}>
                <motion.div whileHover={{ y: -5 }} style={{ padding: '2.5rem', background: '#DBEAFE', borderRadius: '32px', border: '1px solid #bfdbfe', boxShadow: '0 10px 30px rgba(0,0,0,0.02)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '2rem' }}>
                        <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1E3A8A', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}><Hash size={28} /></div>
                        <h4 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#000000' }}>Coding Convention</h4>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        {[
                            { label: 'Department Prefix', value: '2 Characters (e.g., DC)' },
                            { label: 'Year Code', value: '1 Digit (e.g., 2)' },
                            { label: 'Subject Serial', value: '3 Digits (e.g., 101)' }
                        ].map((item, i) => (
                            <div key={i} style={{ padding: '1.25rem', background: 'white', borderRadius: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #f1f5f9' }}>
                                <span style={{ fontSize: '0.9rem', fontWeight: '800', color: '#475569' }}>{item.label}</span>
                                <span style={{ fontSize: '0.9rem', fontWeight: '900', color: '#2563EB' }}>{item.value}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <motion.div whileHover={{ y: -5 }} style={{ padding: '2.5rem', background: '#ecfdf5', borderRadius: '32px', border: '1px solid #d1fae5', boxShadow: '0 10px 30px rgba(0,0,0,0.02)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '2rem' }}>
                        <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}><Layers size={28} /></div>
                        <h4 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#064e3b' }}>Credit Weightage</h4>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        {[
                            { label: 'Theory Sessions', value: '1 Credit / Hr' },
                            { label: 'Tutorials/Sessional', value: '1 Credit / Hr' },
                            { label: 'Lab/Practical Work', value: '0.5 Credit / Hr' },
                            { label: 'Project Work', value: '2 Credits / Unit' },
                            { label: 'Industrial Visit', value: '2 Credits / Day' }
                        ].map((item, i) => (
                            <div key={i} style={{ padding: '1.25rem', background: 'white', borderRadius: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #f1f5f9' }}>
                                <span style={{ fontSize: '0.9rem', fontWeight: '800', color: '#404040' }}>{item.label}</span>
                                <span style={{ fontSize: '0.9rem', fontWeight: '900', color: '#10b981' }}>{item.value}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default CourseManagementWorkspace;
