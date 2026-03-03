import React from 'react';
import { motion } from 'framer-motion';
import {
    User, Mail, Phone, MapPin, Calendar,
    BookOpen, GraduationCap, Award, Briefcase,
    Clock, ShieldCheck, Download, Book, FileText, Globe
} from 'lucide-react';

const FacultyProfile = ({ facultyData }) => {
    // Demo detailed data if not provided (fallback)
    const profile = facultyData || {
        id: 1,
        name: 'Prof. Jaffer Mohadeen',
        dept: 'CSE',
        post: 'Professor & HOD',
        email: 'jaffer.hod@college.edu',
        phone: '+91 98765-43210',
        exp: '20 Years',
        qualification: 'Ph.D in Cloud Computing',
        specialization: 'Cloud computing, Distributed systems',
        subjects: ['Cloud Computing', 'Operating Systems', 'Cloud Security'],
        office: 'Block A, Room 102',
        joinDate: '12-08-2004',
        publications: 12,
        projects: 5
    };

    return (
        <div style={{ width: '100%' }}>
            {/* Profile Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                    backgroundColor: 'white',
                    borderRadius: '24px',
                    padding: '2.5rem',
                    marginBottom: '2rem',
                    border: '1px solid var(--border)',
                    boxShadow: 'var(--shadow-md)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '2.5rem',
                    position: 'relative',
                    overflow: 'hidden'
                }}
            >
                <div style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '300px',
                    height: '100%',
                    background: 'linear-gradient(225deg, var(--primary-light) 0%, transparent 70%)',
                    zIndex: 0
                }}></div>

                <div style={{
                    width: '120px',
                    height: '120px',
                    borderRadius: '30px',
                    backgroundColor: 'var(--primary-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--primary)',
                    fontSize: '3rem',
                    fontWeight: '800',
                    boxShadow: '0 8px 24px rgba(37, 99, 235, 0.1)',
                    zIndex: 1,
                    border: '4px solid white'
                }}>
                    {profile.name.charAt(0)}
                </div>

                <div style={{ flex: 1, zIndex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.02em', color: 'var(--text-main)' }}>
                            {profile.name}
                        </h2>
                        <span style={{
                            padding: '0.4rem 1rem',
                            backgroundColor: 'var(--primary-light)',
                            color: 'var(--primary)',
                            borderRadius: '99px',
                            fontSize: '0.75rem',
                            fontWeight: '800',
                            textTransform: 'uppercase'
                        }}>
                            {profile.post}
                        </span>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', color: 'var(--text-muted)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <GraduationCap size={18} />
                            <span>{profile.dept} Department</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Award size={18} />
                            <span>{profile.qualification}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Briefcase size={18} />
                            <span>{profile.exp} Experience</span>
                        </div>
                    </div>
                </div>

                <div style={{ zIndex: 1 }}>
                    <button style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.875rem 1.5rem',
                        borderRadius: '12px',
                        backgroundColor: 'var(--primary)',
                        color: 'white',
                        border: 'none',
                        fontWeight: '700',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)'
                    }}>
                        <Download size={18} />
                        Download CV
                    </button>
                </div>
            </motion.div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem', width: '100%' }}>
                {/* Contact & Professional Info */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <div className="card" style={{ height: '100%', padding: '2rem', textAlign: 'left', alignItems: 'flex-start' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <User size={20} className="text-primary" />
                            Contact & Info
                        </h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
                            <InfoItem icon={Mail} label="Official Email" value={profile.email} />
                            <InfoItem icon={Phone} label="Direct Contact" value={profile.phone} />
                            <InfoItem icon={MapPin} label="Office Location" value={profile.office || 'N/A'} />
                            <InfoItem icon={Calendar} label="Date of Joining" value={profile.joinDate || 'N/A'} />
                            <InfoItem icon={Globe} label="Specialization" value={profile.specialization || 'N/A'} />
                        </div>
                    </div>
                </motion.div>

                {/* Academic & Research Highlights */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, 1fr)',
                            gap: '1.5rem'
                        }}
                    >
                        <StatCard icon={FileText} label="Publications" value={profile.publications || '8'} color="primary" />
                        <StatCard icon={BookOpen} label="Subjects" value={profile.subjects?.length || '4'} color="success" />
                        <StatCard icon={Briefcase} label="Projects" value={profile.projects || '3'} color="warning" />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="card"
                        style={{ padding: '2rem', textAlign: 'left', alignItems: 'flex-start' }}
                    >
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <BookOpen size={20} color="var(--primary)" />
                            Subjects Taught Currently
                        </h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                            {profile.subjects && profile.subjects.length > 0 ? (
                                profile.subjects.map((sub, i) => (
                                    <div key={i} style={{
                                        padding: '0.8rem 1.2rem',
                                        backgroundColor: '#f1f5f9',
                                        borderRadius: '12px',
                                        fontSize: '0.875rem',
                                        fontWeight: '700',
                                        color: 'var(--text-main)',
                                        border: '1px solid var(--border)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                                    }}>
                                        <Book size={14} color="var(--primary)" />
                                        {sub}
                                    </div>
                                ))
                            ) : (
                                <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>No subjects currently assigned.</p>
                            )}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="card"
                        style={{ padding: '2rem', textAlign: 'left', alignItems: 'flex-start' }}
                    >
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1rem' }}>Bio / Description</h3>
                        <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
                            A dedicated academic professional with over {profile.exp} of teaching and research experience.
                            Focused on student success and innovative research in {profile.specialization || 'Computer Science'}.
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const InfoItem = ({ icon: Icon, label, value }) => (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
        <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            backgroundColor: 'var(--primary-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--primary)',
            flexShrink: 0
        }}>
            <Icon size={18} />
        </div>
        <div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</p>
            <p style={{ fontWeight: '600', color: 'var(--text-main)', lineHeight: '1.4' }}>{value}</p>
        </div>
    </div>
);

const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
        <div className={`icon-box ${color}`} style={{ margin: '0 auto 1rem' }}>
            <Icon size={24} />
        </div>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>{label}</p>
        <p style={{ fontSize: '1.75rem', fontWeight: '800', color: color === 'warning' ? 'var(--warning-dark)' : color === 'success' ? 'var(--success)' : 'var(--primary)' }}>{value}</p>
    </div>
);

export default FacultyProfile;
