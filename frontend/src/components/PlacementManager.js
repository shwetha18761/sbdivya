import React, { useState, useMemo } from 'react';
import { STUDENTS } from '../utils/studentData';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Building2, Users, Calendar, TrendingUp, Plus, Search, Edit3, Trash2,
    Upload, Download, CheckCircle, XCircle, Clock, Award, Briefcase,
    Mail, Phone, MapPin, DollarSign, FileText, Tag, Filter, BarChart3,
    UserCheck, AlertCircle, Eye, Send, ChevronDown, GraduationCap
} from 'lucide-react';

const PlacementManager = ({ user, role }) => {
    const [activeView, setActiveView] = useState('dashboard');

    // Company Management State
    const [companies, setCompanies] = useState(() => {
        const saved = localStorage.getItem('cms_companies');
        return saved ? JSON.parse(saved) : [
            {
                id: 1, name: 'TCS', logo: null, type: 'MNC', location: 'Bangalore',
                hrName: 'Rajesh Kumar', hrEmail: 'rajesh@tcs.com', hrPhone: '+91 98765-43210',
                ctc: '3.5', role: 'Software Developer', description: 'Full stack development role',
                skills: ['Java', 'Spring Boot', 'React'], lastDate: '2026-03-15', driveDate: '2026-03-20',
                applyLink: 'https://www.tcs.com/careers'
            },
            {
                id: 2, name: 'Infosys', logo: null, type: 'MNC', location: 'Mysore',
                hrName: 'Priya Sharma', hrEmail: 'priya@infosys.com', hrPhone: '+91 98765-43211',
                ctc: '4.0', role: 'System Engineer', description: 'Software engineering position',
                skills: ['Python', 'Django', 'AWS'], lastDate: '2026-03-18', driveDate: '2026-03-25',
                applyLink: 'https://www.infosys.com/careers/'
            },
            {
                id: 3, name: 'Amazon', logo: null, type: 'MNC', location: 'Hyderabad',
                hrName: 'Amit Verma', hrEmail: 'amit@amazon.com', hrPhone: '+91 98765-43212',
                ctc: '12.0', role: 'Data Analyst', description: 'Data analytics and visualization',
                skills: ['SQL', 'Python', 'Tableau'], lastDate: '2026-03-20', driveDate: '2026-03-28',
                applyLink: 'https://www.amazon.jobs/en/'
            },
            {
                id: 4, name: 'Larsen & Toubro', logo: null, type: 'Core', location: 'Mumbai',
                hrName: 'Sunita Reddy', hrEmail: 'sunita@lnt.com', hrPhone: '+91 98765-43213',
                ctc: '5.5', role: 'Mechanical Engineer', description: 'Core engineering role',
                skills: ['AutoCAD', 'SolidWorks', 'Project Management'], lastDate: '2026-03-22', driveDate: '2026-03-30',
                applyLink: 'https://www.lntecc.com/careers/'
            }
        ];
    });

    // Students State
    const [students, setStudents] = useState(() => {
        const saved = localStorage.getItem('college_students');
        if (saved) return JSON.parse(saved);

        // Use centralized registry and add placement-specific fields
        return STUDENTS.map(s => ({
            id: s.id,
            name: s.name,
            usn: s.usn,
            branch: s.dept || 'CSE',
            semester: parseInt(s.sem) || 2,
            year: s.year || Math.ceil((parseInt(s.sem) || 2) / 2),
            section: s.section || 'A',
            cgpa: (Math.random() * (9.5 - 7.5) + 7.5).toFixed(1), // Seed realistic CGPA
            backlogs: false
        }));
    });

    // Applications State
    const [applications, setApplications] = useState(() => {
        const saved = localStorage.getItem('cms_applications');
        if (saved) return JSON.parse(saved);

        // Seed some applications using real student data
        return [
            { id: 1, studentId: 101, studentName: 'A KAVITHA', companyId: 1, companyName: 'TCS', status: 'Selected', branch: 'CSE', appliedDate: '2026-02-10' },
            { id: 2, studentId: 102, studentName: 'ABHISHEKA', companyId: 2, companyName: 'Infosys', status: 'Shortlisted', branch: 'CSE', appliedDate: '2026-02-12' },
            { id: 3, studentId: 103, studentName: 'ADARSH REDDY G', companyId: 1, companyName: 'TCS', status: 'Selected', branch: 'CSE', appliedDate: '2026-02-11' },
            { id: 4, studentId: 104, studentName: 'AGASARA KEERTHANA', companyId: 3, companyName: 'Amazon', status: 'Applied', branch: 'CSE', appliedDate: '2026-02-14' },
            { id: 5, studentId: 105, studentName: 'AKHIL S', companyId: 2, companyName: 'Infosys', status: 'Selected', branch: 'CSE', appliedDate: '2026-02-09' }
        ];
    });

    // Drives State
    const [drives, setDrives] = useState([
        {
            id: 1, name: 'Infosys Drive', company: 'Infosys', date: '25th Aug 2024',
            venue: 'Offline', location: 'Campus Hall',
            rounds: ['Aptitude', 'Technical', 'HR'],
            shortlisted: ['ABHISHEKA', 'AGASARA KEERTHANA'],
            selected: ['A KAVITHA', 'AKHIL S']
        }
    ]);

    const [filterCGPA, setFilterCGPA] = useState('7.0');
    const [showEligibleModal, setShowEligibleModal] = useState(false);
    const [showCompanyModal, setShowCompanyModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showCompanyListModal, setShowCompanyListModal] = useState(false);
    const [preSelectedId, setPreSelectedId] = useState(null);

    React.useEffect(() => {
        localStorage.setItem('cms_companies', JSON.stringify(companies));
    }, [companies]);

    React.useEffect(() => {
        localStorage.setItem('cms_applications', JSON.stringify(applications));
    }, [applications]);

    // Migration: backfill demo applyLinks for companies that were saved before this field existed
    React.useEffect(() => {
        const demoLinks = {
            1: 'https://www.tcs.com/careers',
            2: 'https://www.infosys.com/careers/',
            3: 'https://www.amazon.jobs/en/',
            4: 'https://www.lntecc.com/careers/'
        };
        const needsMigration = companies.some(c => !c.applyLink && demoLinks[c.id]);
        if (needsMigration) {
            setCompanies(prev => prev.map(c =>
                (!c.applyLink && demoLinks[c.id]) ? { ...c, applyLink: demoLinks[c.id] } : c
            ));
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Statistics
    const stats = useMemo(() => {
        const totalCompanies = companies.length;
        const placedStudents = applications.filter(a => a.status === 'Selected').length;
        const avgPackage = companies.length > 0
            ? (companies.reduce((sum, c) => sum + parseFloat(c.ctc), 0) / companies.length).toFixed(1)
            : '0';
        const highestPackage = companies.length > 0
            ? Math.max(...companies.map(c => parseFloat(c.ctc))).toFixed(0)
            : '0';

        const placementRate = students.length > 0 ? ((placedStudents / students.length) * 100).toFixed(0) : 0;

        return {
            totalCompanies,
            placedStudents: 120, // Mock data as shown in image
            avgPackage: '5.5',
            highestPackage: '12',
            placementRate,
            applied: 85,
            shortlisted: 45,
            selected: 28,
            rejected: 12
        };
    }, [companies, applications, students]);

    const filteredStudents = students.filter(s => s.cgpa >= parseFloat(filterCGPA));

    if (role === 'student') {
        return <StudentPlacementView user={user} companies={companies} applications={applications} />;
    }

    return (
        <div style={{ width: '100%', background: '#f8fafc', minHeight: '100vh', padding: '2rem' }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <div style={{ width: '48px', height: '48px', background: '#2563eb', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Building2 size={28} color="white" />
                </div>
                <h1 style={{ fontSize: '2rem', fontWeight: '900', color: '#0f172a', margin: 0 }}>Placement Cell</h1>
            </div>

            {/* Top Statistics Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                <StatCardTop
                    icon={Building2}
                    label="Total Companies"
                    value={stats.totalCompanies}
                    iconBg="#e0f2fe"
                    iconColor="#0284c7"
                    onClick={() => setShowCompanyListModal(true)}
                />
                <StatCardTop icon={GraduationCap} label="Total Students Placed" value={stats.placedStudents} iconBg="#dbeafe" iconColor="#1d4ed8" />
                <StatCardTop icon={Briefcase} label="Highest Package" value={`${stats.highestPackage} LPA`} iconBg="#dbeafe" iconColor="#1e40af" />
                <div style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                        <div style={{ width: '40px', height: '40px', background: '#d1fae5', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <CheckCircle size={24} color="#10b981" />
                        </div>
                        <span style={{ fontSize: '0.9rem', fontWeight: '700', color: '#475569' }}>Placement Rate</span>
                    </div>
                    <div style={{ height: '8px', background: '#e5e7eb', borderRadius: '999px', overflow: 'hidden', marginBottom: '0.5rem' }}>
                        <div style={{ width: '75%', height: '100%', background: '#10b981', borderRadius: '999px' }} />
                    </div>
                    <div style={{ fontSize: '0.85rem', fontWeight: '600', color: '#64748b', textAlign: 'right' }}>75%</div>
                </div>
            </div>

            {/* Main Dashboard Layout */}
            <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr 320px', gap: '1.5rem' }}>
                {/* Left Sidebar */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {/* Manage Companies — only editable by placement role */}
                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: '800', color: '#1e293b', marginBottom: '1rem' }}>Manage Companies</h3>
                        {role === 'placement' ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                <button onClick={() => setShowCompanyModal(true)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.75rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer', fontSize: '0.9rem' }}>
                                    <Plus size={18} /> Add Company
                                </button>
                                <button onClick={() => setShowEditModal(true)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.75rem', background: '#f97316', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer', fontSize: '0.9rem' }}>
                                    <Edit3 size={18} /> Edit Company
                                </button>
                                <button onClick={() => setShowDeleteModal(true)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.75rem', background: '#dc2626', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer', fontSize: '0.9rem' }}>
                                    <Trash2 size={18} /> Delete Company
                                </button>
                            </div>
                        ) : (
                            <div style={{ padding: '0.75rem 1rem', background: '#f1f5f9', borderRadius: '10px', fontSize: '0.85rem', color: '#64748b', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Eye size={16} /> View Only
                            </div>
                        )}
                    </div>

                    {/* Eligible Students */}
                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <h3 style={{ fontSize: '1rem', fontWeight: '800', color: '#1e293b', margin: 0 }}>Eligible Students</h3>
                            <button onClick={() => setShowEligibleModal(true)} style={{ padding: '0.4rem 0.8rem', background: '#eff6ff', color: '#2563eb', border: 'none', borderRadius: '8px', fontWeight: '700', fontSize: '0.75rem', cursor: 'pointer' }}>View All</button>
                        </div>
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#64748b', marginBottom: '0.5rem', display: 'block' }}>Filter: CGPA &gt; {filterCGPA}</label>
                            <input type="range" min="6.0" max="9.0" step="0.1" value={filterCGPA} onChange={(e) => setFilterCGPA(e.target.value)} style={{ width: '100%' }} />
                        </div>
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', fontSize: '0.8rem' }}>
                                <thead style={{ background: '#1e3a8a', color: 'white' }}>
                                    <tr>
                                        <th style={{ padding: '0.5rem', textAlign: 'left', fontWeight: '700' }}>Name</th>
                                        <th style={{ padding: '0.5rem', textAlign: 'left', fontWeight: '700' }}>USN</th>
                                        <th style={{ padding: '0.5rem', textAlign: 'left', fontWeight: '700' }}>Branch</th>
                                        <th style={{ padding: '0.5rem', textAlign: 'left', fontWeight: '700' }}>CGPA</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredStudents.slice(0, 3).map(student => (
                                        <tr key={student.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                            <td style={{ padding: '0.5rem', fontWeight: '600' }}>{student.name}</td>
                                            <td style={{ padding: '0.5rem', color: '#64748b' }}>{student.usn}</td>
                                            <td style={{ padding: '0.5rem', fontWeight: '600' }}>{student.branch}</td>
                                            <td style={{ padding: '0.5rem', fontWeight: '700', color: '#10b981' }}>{student.cgpa}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Center Section */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {/* Upcoming Placement Drives */}
                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1e293b', marginBottom: '1.5rem' }}>Upcoming Placement Drives</h3>
                        {drives.map(drive => (
                            <div key={drive.id} style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.25rem', marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                                    <div>
                                        <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#2563eb', marginBottom: '0.25rem' }}>{drive.name}</h4>
                                        <p style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600' }}>{drive.date} | {drive.venue}</p>
                                    </div>
                                    <ChevronDown size={20} color="#94a3b8" />
                                </div>

                                <div style={{ marginBottom: '1rem' }}>
                                    <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#0f172a', marginBottom: '0.5rem' }}>Drive Details:</div>
                                    <div style={{ fontSize: '0.8rem', color: '#475569', lineHeight: '1.6' }}>
                                        <div><strong>Company:</strong> {drive.company}</div>
                                        <div><strong>Venue:</strong> {drive.location}</div>
                                        <div><strong>Rounds:</strong> {drive.rounds.join(', ')}</div>
                                    </div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div style={{ background: '#eff6ff', padding: '1rem', borderRadius: '10px' }}>
                                        <div style={{ fontSize: '0.75rem', fontWeight: '800', color: '#1e40af', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Shortlisted Students</div>
                                        {drive.shortlisted.map((name, idx) => (
                                            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#1e40af', fontWeight: '600', marginBottom: '0.25rem' }}>
                                                <CheckCircle size={14} color="#10b981" />
                                                {name}
                                            </div>
                                        ))}
                                    </div>
                                    <div style={{ background: '#f0fdf4', padding: '1rem', borderRadius: '10px' }}>
                                        <div style={{ fontSize: '0.75rem', fontWeight: '800', color: '#15803d', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Final Selected</div>
                                        {drive.selected.map((name, idx) => (
                                            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#15803d', fontWeight: '700', marginBottom: '0.25rem' }}>
                                                <CheckCircle size={14} color="#10b981" />
                                                {name}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Application Status */}
                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1e293b', marginBottom: '1.5rem' }}>Application Status</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
                            <ApplicationStatusCard label="Applied" count={stats.applied} color="#3b82f6" />
                            <ApplicationStatusCard label="Shortlisted" count={stats.shortlisted} color="#f59e0b" />
                            <ApplicationStatusCard label="Selected" count={stats.selected} color="#10b981" />
                            <ApplicationStatusCard label="Rejected" count={stats.rejected} color="#ef4444" />
                        </div>

                        {/* Bottom Stats */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
                            <BottomStatCard label="Companies Visited" value={stats.totalCompanies} />
                            <BottomStatCard label="Students Placed" value={stats.placedStudents} />
                            <BottomStatCard label="Highest Package" value={`${stats.highestPackage} LPA`} />
                            <BottomStatCard label="Avg. Package" value={`${stats.avgPackage} LPA`} />
                        </div>
                    </div>
                </div>

                {/* Right Sidebar - Job Openings */}
                <div style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0', height: 'fit-content' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: '800', color: '#1e293b', margin: 0 }}>Job Openings</h3>
                        <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#2563eb', background: '#eff6ff', padding: '0.25rem 0.6rem', borderRadius: '999px' }}>{companies.length} open</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '520px', overflowY: 'auto', paddingRight: '0.25rem' }}>
                        {companies.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '2rem 0', color: '#94a3b8' }}>
                                <Briefcase size={32} style={{ marginBottom: '0.75rem', opacity: 0.4 }} />
                                <p style={{ fontSize: '0.85rem', fontWeight: '600' }}>No companies added yet.<br />Click "Add Company" to get started.</p>
                            </div>
                        ) : (
                            companies.map(company => (
                                <div key={company.id} style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem', position: 'relative' }}>
                                    <h4 style={{ fontSize: '1.1rem', fontWeight: '900', color: '#0f172a', marginBottom: '0.25rem' }}>{company.name}</h4>
                                    <p style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600', marginBottom: '0.5rem' }}>{company.role}</p>
                                    {company.ctc && <p style={{ fontSize: '0.8rem', fontWeight: '700', color: '#10b981', marginBottom: '0.75rem' }}>{company.ctc} LPA</p>}
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>

            {/* Placement Analysis */}
            <div style={{ marginTop: '1.5rem', background: 'white', padding: '2rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1e293b', marginBottom: '1.5rem' }}>Placement Analysis</h3>
                <div style={{ marginBottom: '1rem', fontSize: '0.9rem', fontWeight: '700', color: '#475569' }}>Students Placed by Branch</div>
                <BranchChart />
            </div>

            {showCompanyModal && <CompanyModal onClose={() => setShowCompanyModal(false)} companies={companies} setCompanies={setCompanies} />}
            {showEditModal && <EditCompanyModal onClose={() => setShowEditModal(false)} companies={companies} setCompanies={setCompanies} initialId={preSelectedId} />}
            {showDeleteModal && <DeleteCompanyModal onClose={() => setShowDeleteModal(false)} companies={companies} setCompanies={setCompanies} initialId={preSelectedId} />}
            {showCompanyListModal && (
                <CompanyListModal
                    onClose={() => setShowCompanyListModal(false)}
                    companies={companies}
                    onEdit={(id) => {
                        setPreSelectedId(id);
                        setShowEditModal(true);
                        setShowCompanyListModal(false);
                    }}
                    onDelete={(id) => {
                        setPreSelectedId(id);
                        setShowDeleteModal(true);
                        setShowCompanyListModal(false);
                    }}
                    onAdd={() => {
                        setShowCompanyModal(true);
                        setShowCompanyListModal(false);
                    }}
                />
            )}

            {showEligibleModal && <EligibleStudentsModal onClose={() => setShowEligibleModal(false)} students={students} />}
        </div>
    );
};

// Eligible Students Modal
function EligibleStudentsModal({ onClose, students }) {
    const [filterSem, setFilterSem] = useState('All');
    const [filterYear, setFilterYear] = useState('All');
    const [filterSection, setFilterSection] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const filtered = students.filter(s => {
        const matchSem = filterSem === 'All' || s.semester.toString() === filterSem;
        const matchYear = filterYear === 'All' || s.year.toString() === filterYear;
        const matchSec = filterSection === 'All' || s.section === filterSection;
        const q = searchQuery.trim().toLowerCase();
        const matchSearch = !q ||
            s.name.toLowerCase().includes(q) ||
            (s.usn || '').toLowerCase().includes(q);
        return matchSem && matchYear && matchSec && matchSearch;
    });

    const selectStyle = { padding: '0.5rem', borderRadius: '8px', border: '1px solid #e2e8f0', fontWeight: '600', color: '#0f172a' };

    return (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '2rem' }} onClick={onClose}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={e => e.stopPropagation()} style={{ background: 'white', borderRadius: '24px', padding: '2rem', maxWidth: '800px', width: '100%', maxHeight: '85vh', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <div>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: '900', color: '#0f172a', margin: 0 }}>Eligible Students Directory</h2>
                        <p style={{ color: '#64748b', fontSize: '0.85rem', fontWeight: '600', marginTop: '0.25rem' }}>Search by name or reg. number, or filter by Year, Semester, and Section.</p>
                    </div>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }} title="Close"><XCircle size={24} color="#64748b" /></button>
                </div>

                {/* Search Bar */}
                <div style={{ position: 'relative', marginBottom: '1rem' }}>
                    <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                    <input
                        type="text"
                        placeholder="Search by student name or register number..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '0.85rem 1rem 0.85rem 2.75rem',
                            borderRadius: '14px',
                            border: '2px solid #e2e8f0',
                            fontWeight: '600',
                            fontSize: '0.95rem',
                            outline: 'none',
                            transition: 'border-color 0.2s',
                            boxSizing: 'border-box',
                            background: 'white'
                        }}
                        onFocus={e => e.target.style.borderColor = '#6366f1'}
                        onBlur={e => e.target.style.borderColor = '#e2e8f0'}
                    />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery('')}
                            style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: '0.25rem', display: 'flex', alignItems: 'center' }}
                            title="Clear search"
                        >
                            <XCircle size={18} />
                        </button>
                    )}
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', padding: '1.5rem', background: '#f8fafc', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                    <div style={{ flex: 1 }}>
                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '800', color: '#475569', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Academic Year</label>
                        <select value={filterYear} onChange={e => setFilterYear(e.target.value)} style={{ ...selectStyle, width: '100%' }}>
                            <option value="All">All Years</option>
                            <option value="1">1st Year</option>
                            <option value="2">2nd Year</option>
                            <option value="3">3rd Year</option>
                        </select>
                    </div>
                    <div style={{ flex: 1 }}>
                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '800', color: '#475569', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Semester</label>
                        <select value={filterSem} onChange={e => setFilterSem(e.target.value)} style={{ ...selectStyle, width: '100%' }}>
                            <option value="All">All Semesters</option>
                            {[1, 2, 3, 4, 5, 6].map(sem => <option key={sem} value={String(sem)}>Semester {sem}</option>)}
                        </select>
                    </div>
                    <div style={{ flex: 1 }}>
                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '800', color: '#475569', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Class Section</label>
                        <select value={filterSection} onChange={e => setFilterSection(e.target.value)} style={{ ...selectStyle, width: '100%' }}>
                            <option value="All">All Sections</option>
                            <option value="A">Section A</option>
                            <option value="B">Section B</option>
                        </select>
                    </div>
                </div>

                <div style={{ overflowY: 'auto', flex: 1, border: '1px solid #e2e8f0', borderRadius: '12px' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead style={{ background: '#f1f5f9', position: 'sticky', top: 0 }}>
                            <tr>
                                <th style={{ padding: '1rem', fontWeight: '800', fontSize: '0.75rem', color: '#475569', textTransform: 'uppercase', borderBottom: '1px solid #e2e8f0' }}>Student Name</th>
                                <th style={{ padding: '1rem', fontWeight: '800', fontSize: '0.75rem', color: '#475569', textTransform: 'uppercase', borderBottom: '1px solid #e2e8f0' }}>Reg Number (USN)</th>
                                <th style={{ padding: '1rem', fontWeight: '800', fontSize: '0.75rem', color: '#475569', textTransform: 'uppercase', borderBottom: '1px solid #e2e8f0' }}>Year / Sem</th>
                                <th style={{ padding: '1rem', fontWeight: '800', fontSize: '0.75rem', color: '#475569', textTransform: 'uppercase', borderBottom: '1px solid #e2e8f0' }}>Section</th>
                                <th style={{ padding: '1rem', fontWeight: '800', fontSize: '0.75rem', color: '#475569', textTransform: 'uppercase', borderBottom: '1px solid #e2e8f0' }}>CGPA</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length > 0 ? filtered.map(student => (
                                <tr key={student.id} style={{ borderBottom: '1px solid #e2e8f0', background: 'white' }}>
                                    <td style={{ padding: '1rem', fontWeight: '700', color: '#0f172a' }}>{student.name}</td>
                                    <td style={{ padding: '1rem', fontWeight: '700', color: '#2563eb' }}>{student.usn}</td>
                                    <td style={{ padding: '1rem', fontSize: '0.85rem', color: '#64748b', fontWeight: '600' }}>Yr {student.year} / Sem {student.semester}</td>
                                    <td style={{ padding: '1rem', fontWeight: '700', color: '#475569' }}>{student.section}</td>
                                    <td style={{ padding: '1rem', fontWeight: '800', color: '#10b981' }}>{student.cgpa}</td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="5" style={{ padding: '3rem 1rem', textAlign: 'center', color: '#94a3b8', fontWeight: '600' }}>
                                        No eligible students found for the selected criteria.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </div>
    );
}

// Top Stat Card
const StatCardTop = ({ icon: Icon, label, value, iconBg, iconColor, onClick }) => (
    <motion.div
        whileHover={onClick ? { scale: 1.02, y: -5 } : {}}
        onClick={onClick}
        style={{
            background: 'white',
            padding: '1.5rem',
            borderRadius: '16px',
            border: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            cursor: onClick ? 'pointer' : 'default',
            transition: 'box-shadow 0.2s'
        }}
    >
        <div style={{ width: '48px', height: '48px', background: iconBg, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Icon size={24} color={iconColor} />
        </div>
        <div>
            <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#475569', marginBottom: '0.25rem' }}>{label}</div>
            <div style={{ fontSize: '1.75rem', fontWeight: '900', color: '#0f172a' }}>{value}</div>
        </div>
    </motion.div>
);

// Application Status Card
const ApplicationStatusCard = ({ label, count, color }) => (
    <div style={{ background: color, padding: '1.25rem', borderRadius: '12px', textAlign: 'center', color: 'white' }}>
        <div style={{ fontSize: '2rem', fontWeight: '900', marginBottom: '0.25rem' }}>{count}</div>
        <div style={{ fontSize: '0.85rem', fontWeight: '700' }}>{label}</div>
    </div>
);

// Bottom Stat Card
const BottomStatCard = ({ label, value }) => (
    <div style={{ textAlign: 'center', padding: '1rem', background: '#f8fafc', borderRadius: '10px' }}>
        <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748b', marginBottom: '0.5rem' }}>{label}</div>
        <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#0f172a' }}>{value}</div>
    </div>
);

// Company List Modal
function CompanyListModal({ onClose, companies, onEdit, onDelete, onAdd }) {
    return (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '2rem' }} onClick={onClose}>
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                onClick={(e) => e.stopPropagation()}
                style={{ background: 'white', borderRadius: '24px', padding: '2.5rem', maxWidth: '800px', width: '100%', maxHeight: '85vh', overflowY: 'auto' }}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <div>
                        <h2 style={{ fontSize: '1.75rem', fontWeight: '900', color: '#0f172a', margin: 0 }}>Company Directory</h2>
                        <p style={{ color: '#64748b', fontWeight: '600', marginTop: '0.25rem' }}>Manage all registered recruitment partners</p>
                    </div>
                    <button
                        onClick={onAdd}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.25rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '12px', fontWeight: '700', cursor: 'pointer', transition: 'all 0.2s' }}
                    >
                        <Plus size={18} /> Add Company
                    </button>
                </div>

                <div style={{ overflowX: 'auto', background: '#f8fafc', borderRadius: '16px', padding: '1rem' }}>
                    <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 0.75rem' }}>
                        <thead>
                            <tr style={{ color: '#64748b', fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                <th style={{ textAlign: 'left', padding: '0.75rem 1rem' }}>Company</th>
                                <th style={{ textAlign: 'left', padding: '0.75rem 1rem' }}>Package</th>
                                <th style={{ textAlign: 'left', padding: '0.75rem 1rem' }}>Location</th>
                                <th style={{ textAlign: 'right', padding: '0.75rem 1rem' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {companies.map(company => (
                                <tr key={company.id} style={{ background: 'white', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                                    <td style={{ padding: '1rem', borderTopLeftRadius: '12px', borderBottomLeftRadius: '12px' }}>
                                        <div style={{ fontWeight: '800', color: '#0f172a' }}>{company.name}</div>
                                        <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600' }}>{company.role}</div>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ fontWeight: '800', color: '#10b981' }}>{company.ctc} LPA</div>
                                        <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600' }}>{company.type}</div>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#475569', fontWeight: '600', fontSize: '0.85rem' }}>
                                            <MapPin size={14} /> {company.location}
                                        </div>
                                    </td>
                                    <td style={{ padding: '1rem', borderTopRightRadius: '12px', borderBottomRightRadius: '12px', textAlign: 'right' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                            <button
                                                onClick={() => onEdit(company.id)}
                                                style={{ padding: '0.5rem', background: '#ffedd5', color: '#f97316', border: 'none', borderRadius: '8px', cursor: 'pointer', transition: 'all 0.2s' }}
                                                title="Edit Company"
                                            >
                                                <Edit3 size={16} />
                                            </button>
                                            <button
                                                onClick={() => onDelete(company.id)}
                                                style={{ padding: '0.5rem', background: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: '8px', cursor: 'pointer', transition: 'all 0.2s' }}
                                                title="Delete Company"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center' }}>
                    <button
                        onClick={onClose}
                        style={{ padding: '0.75rem 2.5rem', background: '#f1f5f9', color: '#475569', border: 'none', borderRadius: '12px', fontWeight: '800', cursor: 'pointer', transition: 'all 0.2s' }}
                    >
                        Close Directory
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

// Branch Chart
function BranchChart() {
    const data = [
        { branch: 'CSE', placed: 50, color: '#3b82f6' },
        { branch: 'Mechanical', placed: 30, color: '#10b981' },
        { branch: 'Civil', placed: 20, color: '#f59e0b' },
        { branch: 'Metallurgy', placed: 20, color: '#ef4444' }
    ];
    const maxPlaced = 50;

    return (
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2rem', height: '200px', padding: '1rem' }}>
            {data.map(({ branch, placed, color }) => (
                <div key={branch} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#0f172a', marginBottom: 'auto' }}>{placed}</div>
                    <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${(placed / maxPlaced) * 140}px` }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        style={{ width: '100%', background: color, borderRadius: '8px 8px 0 0', minHeight: '20px' }}
                    />
                    <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#64748b' }}>{branch}</div>
                </div>
            ))}
        </div>
    );
};

// Company Modal
function CompanyModal({ onClose, companies, setCompanies }) {
    const [formData, setFormData] = useState({
        name: '', type: 'IT', location: '', hrName: '', hrEmail: '', hrPhone: '',
        ctc: '', role: '', description: '', skills: [], lastDate: '', driveDate: '', applyLink: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        setCompanies([...companies, { ...formData, id: Date.now() }]);
        onClose();
    };

    return (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '2rem' }} onClick={onClose}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()} style={{ background: 'white', borderRadius: '24px', padding: '2rem', maxWidth: '500px', width: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '900', marginBottom: '1.5rem' }}>Add New Company</h2>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <input required placeholder="Company Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} style={{ padding: '0.75rem', borderRadius: '10px', border: '1px solid #e2e8f0', fontWeight: '600' }} />
                    <select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} style={{ padding: '0.75rem', borderRadius: '10px', border: '1px solid #e2e8f0', fontWeight: '600' }}>
                        <option>IT</option><option>Core</option><option>Startup</option><option>MNC</option>
                    </select>
                    <input required placeholder="Location" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} style={{ padding: '0.75rem', borderRadius: '10px', border: '1px solid #e2e8f0', fontWeight: '600' }} />
                    <input required placeholder="HR Name" value={formData.hrName} onChange={(e) => setFormData({ ...formData, hrName: e.target.value })} style={{ padding: '0.75rem', borderRadius: '10px', border: '1px solid #e2e8f0', fontWeight: '600' }} />
                    <input required type="number" step="0.1" placeholder="CTC (LPA)" value={formData.ctc} onChange={(e) => setFormData({ ...formData, ctc: e.target.value })} style={{ padding: '0.75rem', borderRadius: '10px', border: '1px solid #e2e8f0', fontWeight: '600' }} />
                    <input required placeholder="Job Role" value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} style={{ padding: '0.75rem', borderRadius: '10px', border: '1px solid #e2e8f0', fontWeight: '600' }} />
                    <input placeholder="Application Link (URL to apply)" value={formData.applyLink} onChange={(e) => setFormData({ ...formData, applyLink: e.target.value })} style={{ padding: '0.75rem', borderRadius: '10px', border: '1px solid #e2e8f0', fontWeight: '600' }} />
                    <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                        <button type="button" onClick={onClose} style={{ flex: 1, padding: '0.75rem', background: '#f1f5f9', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer' }}>Cancel</button>
                        <button type="submit" style={{ flex: 1, padding: '0.75rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer' }}>Add Company</button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

// Edit Company Modal
function EditCompanyModal({ onClose, companies, setCompanies, initialId }) {
    const [selectedId, setSelectedId] = useState(initialId || companies[0]?.id || '');
    const selected = companies.find(c => c.id === Number(selectedId)) || companies[0] || {};
    const [formData, setFormData] = useState({ ...selected });

    const handleSelect = (e) => {
        const id = Number(e.target.value);
        setSelectedId(id);
        const found = companies.find(c => c.id === id);
        if (found) setFormData({ ...found });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setCompanies(companies.map(c => c.id === formData.id ? { ...formData } : c));
        onClose();
    };

    const inputStyle = { padding: '0.75rem', borderRadius: '10px', border: '1px solid #e2e8f0', fontWeight: '600', width: '100%', boxSizing: 'border-box' };

    return (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '2rem' }} onClick={onClose}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} onClick={e => e.stopPropagation()} style={{ background: 'white', borderRadius: '24px', padding: '2rem', maxWidth: '500px', width: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '900', marginBottom: '1.5rem', color: '#f97316' }}>✏️ Edit Company</h2>
                {companies.length === 0 ? (
                    <p style={{ color: '#64748b', textAlign: 'center', padding: '1rem' }}>No companies to edit. Add one first.</p>
                ) : (
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div>
                            <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#64748b', display: 'block', marginBottom: '0.4rem' }}>Select Company</label>
                            <select value={selectedId} onChange={handleSelect} style={inputStyle}>
                                {companies.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                        </div>
                        <input required placeholder="Company Name" value={formData.name || ''} onChange={e => setFormData({ ...formData, name: e.target.value })} style={inputStyle} />
                        <select value={formData.type || 'IT'} onChange={e => setFormData({ ...formData, type: e.target.value })} style={inputStyle}>
                            <option>IT</option><option>Core</option><option>Startup</option><option>MNC</option>
                        </select>
                        <input placeholder="Location" value={formData.location || ''} onChange={e => setFormData({ ...formData, location: e.target.value })} style={inputStyle} />
                        <input placeholder="HR Name" value={formData.hrName || ''} onChange={e => setFormData({ ...formData, hrName: e.target.value })} style={inputStyle} />
                        <input type="number" step="0.1" placeholder="CTC (LPA)" value={formData.ctc || ''} onChange={e => setFormData({ ...formData, ctc: e.target.value })} style={inputStyle} />
                        <input required placeholder="Job Role" value={formData.role || ''} onChange={e => setFormData({ ...formData, role: e.target.value })} style={inputStyle} />
                        <input placeholder="Application Link (URL to apply)" value={formData.applyLink || ''} onChange={e => setFormData({ ...formData, applyLink: e.target.value })} style={inputStyle} />
                        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                            <button type="button" onClick={onClose} style={{ flex: 1, padding: '0.75rem', background: '#f1f5f9', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer' }}>Cancel</button>
                            <button type="submit" style={{ flex: 1, padding: '0.75rem', background: '#f97316', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer' }}>Save Changes</button>
                        </div>
                    </form>
                )}
            </motion.div>
        </div>
    );
};

// Delete Company Modal
function DeleteCompanyModal({ onClose, companies, setCompanies, initialId }) {
    const [selectedId, setSelectedId] = useState(initialId || companies[0]?.id || '');
    const selected = companies.find(c => c.id === Number(selectedId)) || companies[0];

    const handleDelete = () => {
        setCompanies(companies.filter(c => c.id !== Number(selectedId)));
        onClose();
    };

    const inputStyle = { padding: '0.75rem', borderRadius: '10px', border: '1px solid #e2e8f0', fontWeight: '600', width: '100%', boxSizing: 'border-box' };

    return (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '2rem' }} onClick={onClose}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} onClick={e => e.stopPropagation()} style={{ background: 'white', borderRadius: '24px', padding: '2rem', maxWidth: '420px', width: '100%' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '900', marginBottom: '1.5rem', color: '#dc2626' }}>🗑️ Delete Company</h2>
                {companies.length === 0 ? (
                    <p style={{ color: '#64748b', textAlign: 'center', padding: '1rem' }}>No companies to delete.</p>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div>
                            <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#64748b', display: 'block', marginBottom: '0.4rem' }}>Select Company to Delete</label>
                            <select value={selectedId} onChange={e => setSelectedId(e.target.value)} style={inputStyle}>
                                {companies.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                        </div>
                        {selected && (
                            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '1rem' }}>
                                <p style={{ fontWeight: '800', color: '#dc2626', marginBottom: '0.25rem' }}>{selected.name}</p>
                                <p style={{ fontSize: '0.85rem', color: '#64748b' }}>{selected.role} · {selected.ctc} LPA · {selected.location}</p>
                                <p style={{ fontSize: '0.8rem', color: '#ef4444', marginTop: '0.75rem', fontWeight: '600' }}>⚠️ This action cannot be undone.</p>
                            </div>
                        )}
                        <div style={{ display: 'flex', gap: '0.75rem' }}>
                            <button onClick={onClose} style={{ flex: 1, padding: '0.75rem', background: '#f1f5f9', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer' }}>Cancel</button>
                            <button onClick={handleDelete} style={{ flex: 1, padding: '0.75rem', background: '#dc2626', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer' }}>Delete</button>
                        </div>
                    </div>
                )}
            </motion.div>
        </div>
    );
};

// Student Placement View
const StudentPlacementView = ({ user, companies, applications }) => (
    <div style={{ padding: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '900', marginBottom: '2rem' }}>Student Placement Portal</h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {companies.map(company => (
                <div key={company.id} style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '900', marginBottom: '0.5rem' }}>{company.name}</h3>
                    <p style={{ color: '#64748b', marginBottom: '1rem' }}>{company.role}</p>
                    <div style={{ fontSize: '1.25rem', fontWeight: '900', color: '#10b981', marginBottom: '1rem' }}>{company.ctc} LPA</div>
                    {company.applyLink ? (
                        <a
                            href={company.applyLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ display: 'block', width: '100%', padding: '0.75rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer', textAlign: 'center', textDecoration: 'none', boxSizing: 'border-box' }}
                        >
                            Apply Now
                        </a>
                    ) : (
                        <button
                            onClick={() => alert('No application link added for this company yet.')}
                            style={{ width: '100%', padding: '0.75rem', background: '#94a3b8', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'not-allowed' }}
                        >
                            Link Not Available
                        </button>
                    )}
                </div>
            ))}
        </div>
    </div>
);

export default PlacementManager;
