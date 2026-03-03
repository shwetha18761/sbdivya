import React from 'react';
import { motion } from 'framer-motion';
import { Flag, Lightbulb, Target, GraduationCap, Building2, CheckCircle2, Award, Zap, ShieldCheck } from 'lucide-react';

const AboutUs = ({ isDark = false }) => {
    const facilities = [
        { name: "Smart Classrooms", icon: Zap },
        { name: "Computer Laboratories", icon: Building2 },
        { name: "Central Library", icon: Building2 },
        { name: "Well-equipped Labs", icon: Award },
        { name: "Sports Facilities", icon: Target },
        { name: "Campus Wi-Fi", icon: ShieldCheck },
    ];

    const courses = [
        "Diploma in Computer Science Engineering",
        "Diploma in Metallurgy Engineering",
        "Diploma in Mechanical Engineering",
        "Diploma in Electrical Engineering",
        "Diploma in Civil Engineering"
    ];

    const stats = [
        { label: "Legacy", value: "34+", sub: "Years" },
        { label: "Faculty", value: "85+", sub: "Experts" },
        { label: "Placements", value: "80%", sub: "Success" },
        { label: "Campus", value: "25", sub: "Acres" }
    ];

    const styles = {
        card: {
            background: isDark ? 'rgba(255, 255, 255, 0.03)' : 'white',
            backdropFilter: 'blur(10px)',
            border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : '#f1f5f9'}`,
            borderRadius: '32px',
            padding: '2.5rem',
            transition: 'transform 0.3s ease',
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>

            {/* Hero Section with Campus Image */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                    position: 'relative',
                    height: '400px',
                    borderRadius: '40px',
                    overflow: 'hidden',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                    border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #f1f5f9'
                }}
            >
                <img
                    src="/assets/campus_detailed.jpg"
                    alt="SGP Ballari Campus Block"
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: 'brightness(0.85)'
                    }}
                />
                <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '3rem',
                    background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                    color: 'white'
                }}>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '900', marginBottom: '0.5rem' }}>Our Campus</h1>
                    <p style={{ fontSize: '1.2rem', fontWeight: '600', opacity: 0.9 }}>Inspiring excellence through a modern learning environment.</p>
                </div>
            </motion.div>

            {/* Stats Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        style={styles.card}
                    >
                        <span style={{ display: 'block', fontSize: '2.5rem', fontWeight: '900', color: '#60a5fa' }}>{stat.value}</span>
                        <span style={{ display: 'block', fontSize: '0.875rem', fontWeight: 'bold', color: isDark ? 'rgba(255,255,255,0.4)' : '#64748b', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '0.5rem' }}>
                            {stat.label} <span style={{ color: '#60a5fa' }}>•</span> {stat.sub}
                        </span>
                    </motion.div>
                ))}
            </div>

            {/* Content Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '2.5rem' }}>

                {/* Mission & Vision */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <motion.div style={styles.card}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.5rem' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: '#3b82f6', justifyContent: 'center' }}>
                                <Target size={24} />
                            </div>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: '900' }}>Our Vision</h2>
                        </div>
                        <p style={{ color: isDark ? 'rgba(255,255,255,0.6)' : '#64748b', lineHeight: '1.8', fontSize: '1.1rem', fontWeight: '500' }}>
                            To become a leading technical institution by providing quality education, innovation, inspiration, and skill-based learning to empower students for their professional careers.
                        </p>
                    </motion.div>

                    <motion.div style={styles.card}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.5rem' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(168, 85, 247, 0.1)', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: '#a855f7', justifyContent: 'center' }}>
                                <Flag size={24} />
                            </div>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: '900' }}>Our Mission</h2>
                        </div>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {[
                                "To provide strong technical education and core values",
                                "To encourage practical and project-based learning ecosystems",
                                "To develop ethical and skilled professionals for the nation",
                                "To support students in placements and lifelong careers"
                            ].map((item, idx) => (
                                <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: isDark ? 'rgba(255,255,255,0.6)' : '#64748b' }}>
                                    <CheckCircle2 size={18} color="#a855f7" />
                                    <span style={{ fontWeight: '500' }}>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                {/* Academic Excellence */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <motion.div style={styles.card}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.5rem' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(34, 197, 94, 0.1)', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: '#22c55e', justifyContent: 'center' }}>
                                <GraduationCap size={24} />
                            </div>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: '900' }}>Academic Programs</h2>
                        </div>
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {courses.map((course, idx) => (
                                <div key={idx} style={{ padding: '1rem 1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', fontWeight: '600', color: isDark ? 'rgba(255,255,255,0.8)' : '#1e293b' }}>
                                    {course}
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div style={styles.card}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.5rem' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(245, 158, 11, 0.1)', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: '#f59e0b', justifyContent: 'center' }}>
                                <Building2 size={24} />
                            </div>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: '900' }}>Infrastructures</h2>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            {facilities.map((fac, idx) => (
                                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', fontSize: '0.875rem', fontWeight: '500' }}>
                                    <fac.icon size={16} color="#f59e0b" />
                                    {fac.name}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

            </div>
        </div>
    );
};

export default AboutUs;

