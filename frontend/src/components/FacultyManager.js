import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserRound, Search, Mail, Phone, Book, ArrowLeft, Plus, Trash2, Edit3, Users, Award, BookOpen, ChevronDown, Sparkles } from 'lucide-react';
import DepartmentSelector from './DepartmentSelector';
import { getAllowedDepartments } from '../utils/deptUtils';
import FacultyProfile from './FacultyProfile';

const FacultyManager = ({ user, role }) => {
    const [faculty, setFaculty] = useState(() => {
        const saved = localStorage.getItem('cms_faculty');
        return saved ? JSON.parse(saved) : [
            {
                id: 1, name: 'Prof. Jaffer Mohadeen', dept: 'CSE', post: 'Professor & HOD',
                email: 'jaffer.hod@college.edu', phone: '+91 98765-43210', exp: '20 Years',
                qualification: 'Ph.D in Cloud Computing',
                specialization: 'Cloud computing, Distributed systems',
                subjects: ['Cloud Computing', 'Operating Systems', 'Cloud Security'],
                office: 'Block A, Room 102', joinDate: '12-08-2004', publications: 15, projects: 5
            },
            {
                id: 2, name: 'Miss Manju Sree', dept: 'CSE', post: 'Asst. Professor',
                email: 'manjusree@college.edu', phone: '+91 98765-43211', exp: '5 Years',
                qualification: 'M.Tech in CSE',
                specialization: 'Web Technologies, UI/UX',
                subjects: ['Web Development', 'ReactJS', 'HCI'],
                office: 'Block A, Room 105', joinDate: '05-06-2019', publications: 4, projects: 2
            },
            {
                id: 3, name: 'Mr. Ramesh Gouda', dept: 'CSE', post: 'Asst. Professor',
                email: 'ramesh@college.edu', phone: '+91 98765-43212', exp: '7 Years',
                qualification: 'M.Tech in Software Engineering',
                specialization: 'Software Testing, Agile',
                subjects: ['Software Engineering', 'Testing Tools', 'DBMS'],
                office: 'Block A, Room 106', joinDate: '10-01-2017', publications: 6, projects: 3
            },
            {
                id: 4, name: 'Wahida Banu', dept: 'CSE', post: 'Associate Professor',
                email: 'wahida@college.edu', phone: '+91 98765-43213', exp: '12 Years',
                qualification: 'Ph.D in AI/ML',
                specialization: 'Artificial Intelligence, Neural Networks',
                subjects: ['AI & ML', 'Python for DS', 'Neural Networks'],
                office: 'Block B, Room 201', joinDate: '15-07-2012', publications: 10, projects: 4
            },
            {
                id: 5, name: 'Nasrin Banu', dept: 'CSE', post: 'Asst. Professor',
                email: 'nasrin@college.edu', phone: '+91 98765-43214', exp: '6 Years',
                qualification: 'M.Tech in Data Science', specialization: 'Big Data Analytics',
                subjects: ['Big Data', 'Spark', 'Hadoop'], office: 'Block B, Room 202', joinDate: '20-08-2018'
            },
            {
                id: 6, name: 'Sunil Babu H', dept: 'CSE', post: 'Asst. Professor',
                email: 'sunil@college.edu', phone: '+91 98765-43215', exp: '8 Years',
                qualification: 'Ph.D (Pursuing)', specialization: 'Network Security',
                subjects: ['Computer Networks', 'Cryptography', 'Cyber Security'], office: 'Block B, Room 203'
            },
            { id: 7, name: 'Shreedar Singh', dept: 'CSE', post: 'Professor', email: 'shreedar@college.edu', phone: '+91 98765-43216', exp: '15 Years', subjects: ['Microprocessors', 'Embedded Systems'] },
            { id: 8, name: 'Mr. MD Hasib', dept: 'CSE', post: 'Asst. Professor', email: 'hasib@college.edu', phone: '+91 98765-43217', exp: '4 Years', subjects: ['Java Programming', 'OOPS'] },
            { id: 9, name: 'Supriya', dept: 'CSE', post: 'Asst. Professor', email: 'supriya@college.edu', phone: '+91 98765-43218', exp: '5 Years', subjects: ['Discrete Mathematics', 'ATC'] },
            { id: 10, name: 'Bindu P', dept: 'CSE', post: 'Asst. Professor', email: 'bindu@college.edu', phone: '+91 98765-43219', exp: '6 Years', subjects: ['COA', 'Digital Design'] },
            { id: 11, name: 'Mrs. M.MD Rafiq', dept: 'CSE', post: 'Associate Professor', email: 'rafiq@college.edu', phone: '+91 98765-43220', exp: '11 Years', subjects: ['C#', '.NET Framework'] },
            {
                id: 12, name: 'Dr. Robert Brown', dept: 'Mechanical', post: 'Professor & HOD',
                email: 'robert.b@college.edu', phone: '+1 234-567-8901', exp: '15 Years',
                qualification: 'Ph.D in Thermodynamics', specialization: 'Fluid Mechanics',
                subjects: ['Thermodynamics', 'Fluid Mechanics', 'Heat Transfer'], office: 'Mech Block, M1'
            },
            { id: 13, name: 'Prof. Michael Wilson', dept: 'Civil', post: 'Asst. Professor', email: 'michael.w@college.edu', phone: '+1 234-567-8903', exp: '8 Years', subjects: ['Structural Analysis', 'Geotechnical'] },
            { id: 14, name: 'Dr. Emily Davis', dept: 'EEE', post: 'Associate Professor', email: 'emily.d@college.edu', phone: '+1 234-567-8904', exp: '10 Years', subjects: ['Control Systems', 'Power Electronics'] },
            { id: 15, name: 'Dr. James Johnson', dept: 'Metallurgy', post: 'Professor', email: 'james.j@college.edu', phone: '+1 234-567-8905', exp: '14 Years', subjects: ['Material Science', 'X-Ray Diffraction'] }
        ];
    });

    React.useEffect(() => {
        localStorage.setItem('cms_faculty', JSON.stringify(faculty));
    }, [faculty]);

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDept, setSelectedDept] = useState('None');
    const [selectedFaculty, setSelectedFaculty] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [editingFaculty, setEditingFaculty] = useState(null);
    const [formData, setFormData] = useState({ name: '', post: '', email: '', phone: '', exp: '', dept: '' });

    // Determine which departments to show based on role
    const departmentsList = getAllowedDepartments(user, role);

    // Filter departments based on selection
    const displayedDepartments = selectedDept === 'All'
        ? departmentsList
        : selectedDept === 'None'
            ? []
            : departmentsList.filter(d => d === selectedDept);

    const handleOpenAdd = () => {
        setEditingFaculty(null);
        setFormData({ name: '', post: '', email: '', phone: '', exp: '', dept: selectedDept === 'All' || selectedDept === 'None' ? '' : selectedDept });
        setShowModal(true);
    };

    const handleOpenEdit = (f, e) => {
        e.stopPropagation();
        setEditingFaculty(f);
        setFormData({ name: f.name, post: f.post, email: f.email, phone: f.phone, exp: f.exp, dept: f.dept });
        setShowModal(true);
    };

    const handleDeleteFaculty = (id, e) => {
        e.stopPropagation();
        if (window.confirm('Are you sure you want to delete this faculty member?')) {
            setFaculty(faculty.filter(f => f.id !== id));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingFaculty) {
            setFaculty(faculty.map(f =>
                f.id === editingFaculty.id ? { ...f, ...formData } : f
            ));
        } else {
            setFaculty([
                ...faculty,
                {
                    id: Date.now(),
                    ...formData
                }
            ]);
        }
        setShowModal(false);
    };

    if (selectedFaculty) {
        return (
            <div style={{ width: '100%' }}>
                <button
                    onClick={() => setSelectedFaculty(null)}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.5rem 1rem',
                        borderRadius: '8px',
                        border: '1px solid var(--border)',
                        background: 'white',
                        color: 'var(--text-muted)',
                        fontWeight: '600',
                        cursor: 'pointer',
                        marginBottom: '2rem',
                        transition: 'all 0.2s'
                    }}
                >
                    <ArrowLeft size={16} />
                    Back to Faculty List
                </button>
                <FacultyProfile facultyData={selectedFaculty} />
            </div>
        );
    }

    return (
        <div style={{ width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem', gap: '2rem' }}>
                <div style={{ position: 'relative', flex: 1, maxWidth: '450px' }}>
                    <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search faculty name..."
                        style={{
                            width: '100%',
                            padding: '0.75rem 1rem 0.75rem 2.5rem',
                            borderRadius: '16px',
                            border: '1px solid var(--border)',
                            background: 'white',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                        }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    {role === 'admin' && (
                        <button
                            onClick={handleOpenAdd}
                            className="btn-primary"
                            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', borderRadius: '16px' }}
                        >
                            <Plus size={20} /> Add Faculty
                        </button>
                    )}
                    <DepartmentSelector
                        departments={departmentsList}
                        selectedDept={selectedDept}
                        setSelectedDept={setSelectedDept}
                    />
                </div>
            </div>

            {/* ── Welcome / Empty State ── */}
            {selectedDept === 'None' && (
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    style={{ width: '100%', textAlign: 'center', paddingTop: '2rem' }}
                >
                    {/* Stats Row */}
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '3.5rem', flexWrap: 'wrap' }}>
                        {[
                            { icon: Users, label: 'Total Faculty', value: faculty.length, color: '#3b82f6', bg: '#eff6ff', border: '#bfdbfe' },
                            { icon: BookOpen, label: 'Departments', value: departmentsList.length, color: '#8b5cf6', bg: '#f5f3ff', border: '#ddd6fe' },
                            { icon: Award, label: 'Avg. Experience', value: '8+ Yrs', color: '#10b981', bg: '#ecfdf5', border: '#a7f3d0' },
                            { icon: Sparkles, label: 'PhD Faculty', value: faculty.filter(f => f.qualification?.includes('Ph.D')).length, color: '#f59e0b', bg: '#fffbeb', border: '#fde68a' },
                        ].map(({ icon: Icon, label, value, color, bg, border }, i) => (
                            <motion.div
                                key={label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                style={{
                                    background: bg,
                                    border: `1px solid ${border}`,
                                    borderRadius: '24px',
                                    padding: '1.75rem 2.5rem',
                                    minWidth: '170px',
                                    boxShadow: `0 8px 24px ${color}18`
                                }}
                            >
                                <div style={{ width: '52px', height: '52px', borderRadius: '16px', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', boxShadow: `0 4px 12px ${color}25` }}>
                                    <Icon size={26} color={color} />
                                </div>
                                <div style={{ fontSize: '2rem', fontWeight: '900', color, lineHeight: 1 }}>{value}</div>
                                <div style={{ fontSize: '0.78rem', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '0.4rem' }}>{label}</div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Central Prompt */}
                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
                        style={{
                            display: 'inline-flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '1.5rem',
                            background: 'linear-gradient(135deg, #eff6ff 0%, #f5f3ff 100%)',
                            border: '2px dashed #c7d2fe',
                            borderRadius: '32px',
                            padding: '3rem 4rem',
                            maxWidth: '480px'
                        }}
                    >
                        <div style={{
                            width: '80px', height: '80px', borderRadius: '28px',
                            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: '0 16px 32px rgba(59,130,246,0.25)'
                        }}>
                            <UserRound size={40} color="white" />
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: '900', color: '#0f172a', marginBottom: '0.5rem' }}>
                                Explore Teaching Faculty
                            </h3>
                            <p style={{ fontSize: '0.95rem', color: '#64748b', fontWeight: '500', lineHeight: 1.6 }}>
                                Select a department from the dropdown above to view faculty profiles, contact details, and expertise.
                            </p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#6366f1', fontWeight: '800', fontSize: '0.9rem' }}>
                            <ChevronDown size={20} />
                            Choose a Department to get started
                        </div>
                    </motion.div>
                </motion.div>
            )}

            {displayedDepartments.map(dept => {
                const deptFaculty = faculty.filter(f =>
                    f.dept === dept &&
                    f.name.toLowerCase().includes(searchTerm.toLowerCase())
                );

                if (deptFaculty.length === 0) return null;

                return (
                    <div key={dept} style={{ marginBottom: '4rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                            <h2 style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-main)', letterSpacing: '-0.02em' }}>
                                {dept} Department
                            </h2>
                            <div style={{ height: '2px', flex: 1, background: 'linear-gradient(to right, var(--border), transparent)' }}></div>
                            <span style={{ fontSize: '0.875rem', fontWeight: '700', color: 'var(--primary)', backgroundColor: 'var(--primary-light)', padding: '0.25rem 0.75rem', borderRadius: '8px' }}>
                                {deptFaculty.length} Faculty Members
                            </span>
                        </div>

                        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
                            {deptFaculty.map((f) => (
                                <motion.div
                                    key={f.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="card"
                                    style={{ alignItems: 'flex-start', textAlign: 'left', padding: '2rem', background: 'white', border: '1px solid var(--border)', borderRadius: '24px' }}
                                >
                                    <div style={{ display: 'flex', gap: '1.5rem', width: '100%', marginBottom: '2rem' }}>
                                        <div style={{
                                            width: '72px', height: '72px', borderRadius: '20px',
                                            backgroundColor: 'var(--primary-light)', color: 'var(--primary)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            boxShadow: '0 8px 16px rgba(37, 99, 235, 0.1)'
                                        }}>
                                            <UserRound size={36} />
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                <div>
                                                    <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '0.25rem' }}>{f.name}</h3>
                                                    <p style={{ color: 'var(--primary)', fontSize: '0.875rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{f.post}</p>
                                                </div>
                                                {role === 'admin' && (
                                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                        <button
                                                            onClick={(e) => handleOpenEdit(f, e)}
                                                            style={{ border: 'none', background: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.25rem' }}>
                                                            <Edit3 size={18} />
                                                        </button>
                                                        <button
                                                            onClick={(e) => handleDeleteFaculty(f.id, e)}
                                                            style={{ border: 'none', background: 'none', color: 'var(--danger)', cursor: 'pointer', padding: '0.25rem' }}>
                                                            <Trash2 size={18} />
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', padding: '1.5rem', background: '#f8fafc', borderRadius: '16px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.875rem', color: 'var(--text-main)', fontWeight: '500' }}>
                                            <Mail size={16} color="var(--primary)" /> {f.email}
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.875rem', color: 'var(--text-main)', fontWeight: '500' }}>
                                            <Phone size={16} color="var(--primary)" /> {f.phone}
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.875rem', color: 'var(--text-main)', fontWeight: '500' }}>
                                            <Book size={16} color="var(--primary)" /> {f.exp} Clinical/Teaching Exp
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setSelectedFaculty(f)}
                                        className="btn-primary"
                                        style={{ width: '100%', marginTop: '2rem', padding: '1rem', borderRadius: '16px', fontWeight: '800', background: 'transparent', border: '2px solid var(--primary)', color: 'var(--primary)' }}
                                    >
                                        View Full Profile
                                    </button>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                );
            })}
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
                        style={{ width: '500px', padding: '2.5rem', textAlign: 'left', alignItems: 'flex-start' }}
                    >
                        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>{editingFaculty ? 'Edit Faculty' : 'Add New Faculty'}</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Fill in the details for the faculty member.</p>

                        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter Name"
                                    required
                                    value={formData.name}
                                    onChange={(e) => {
                                        // Allow only letters, spaces, dots, hyphens, apostrophes
                                        const val = e.target.value.replace(/[^a-zA-Z .'-]/g, '');
                                        setFormData({ ...formData, name: val });
                                    }}
                                />
                            </div>
                            <div className="form-group">
                                <label>Designation / Post</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Asst. Professor"
                                    required
                                    value={formData.post}
                                    onChange={(e) => setFormData({ ...formData, post: e.target.value })}
                                />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div className="form-group">
                                    <label>Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="email@college.edu"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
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
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div className="form-group">
                                    <label>Experience (Years)</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. 5 Years"
                                        value={formData.exp}
                                        onChange={(e) => setFormData({ ...formData, exp: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Department</label>
                                    <select
                                        value={formData.dept}
                                        required
                                        onChange={(e) => setFormData({ ...formData, dept: e.target.value })}
                                        style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', width: '100%' }}
                                    >
                                        <option value="">Select Dept</option>
                                        {departmentsList.map(d => <option key={d} value={d}>{d}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', width: '100%' }}>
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
                                    {editingFaculty ? 'Save Changes' : 'Add Faculty'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default FacultyManager;
