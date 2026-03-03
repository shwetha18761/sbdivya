import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Download, FileText, Search, Filter, ExternalLink, Plus, Upload, X, Save, File, Trash2, Eye, Info } from 'lucide-react';

const CACHE_VERSION = 'v2.2'; // Increment this to force-refresh materials for all users

const StudyMaterial = ({ user, role }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedSubject, setSelectedSubject] = useState('All');
    const [selectedBranch, setSelectedBranch] = useState('CSE');
    const [selectedYear, setSelectedYear] = useState('1');
    const [selectedSem, setSelectedSem] = useState('All');
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [previewingMaterial, setPreviewingMaterial] = useState(null);
    const [uploadForm, setUploadForm] = useState({
        title: '',
        subject: 'Data Structures',
        description: '',
        topics: '',
        content: '',
        semester: '1',
        branch: 'CSE',
        year: '1'
    });

    // Study material subjects based on official CSE curriculum
    const cseSubjects = [
        'All',
        'Engineering Mathematics - I', 'Communication Skills - I', 'Applied Science', 'Engineering Graphics',
        'Engineering Mathematics - II', 'Communication Skills - II', 'Applied Science - II', 'Workshop Practice',
        'Data Structures', 'Digital Logic Design', 'Computer Architecture',
        'Database Management Systems', 'Operating Systems', 'OOPs with Java',
        'Software Engineering', 'Computer Networks', 'Industrial Training',
        'Management & Ethics', 'Cloud Computing', 'Major Project'
    ];

    // Engineering branches - Aligned with Polytechnic Registry
    const branches = [
        { id: 'CSE', name: 'Computer Science & Engineering' },
        { id: 'Mechanical', name: 'Mechanical Engineering' },
        { id: 'Civil', name: 'Civil Engineering' },
        { id: 'EEE', name: 'Electrical & Electronics' },
        { id: 'Metallurgy', name: 'Metallurgy' }
    ];

    // Academic years
    const years = [
        { id: '1', name: '1st Year' },
        { id: '2', name: '2nd Year' },
        { id: '3', name: '3rd Year' }
    ];

    const [materials, setMaterials] = useState(() => {
        const saved = localStorage.getItem('sgp_study_materials');
        const savedVersion = localStorage.getItem('sgp_study_materials_version');

        if (saved && savedVersion === CACHE_VERSION) return JSON.parse(saved);

        // Initial defaults only if no data exists at all
        const defaults = [
            // Semester 1
            {
                id: 1,
                title: 'Engineering Mathematics - I Notes',
                subject: 'Engineering Mathematics - I',
                description: 'Foundational mathematics covering Calculus and Matrices',
                topics: ['Matrices', 'Calculus', 'Trigonometry', 'Analytical Geometry'],
                semester: 1, branch: 'CSE', year: '1', downloads: 245, lastUpdated: '2026-01-15'
            },
            {
                id: 2,
                title: 'Communication Skills - I Guide',
                subject: 'Communication Skills - I',
                description: 'Basic English communication and grammar',
                topics: ['Grammar', 'Vocabulary', 'Listening', 'Speaking'],
                semester: 1, branch: 'CSE', year: '1', downloads: 156, lastUpdated: '2026-01-10'
            },
            {
                id: 3,
                title: 'Applied Science Lab Manual',
                subject: 'Applied Science',
                description: 'Principles of Physics and Chemistry for engineers',
                topics: ['Mechanics', 'Thermodynamics', 'Organic Chemistry', 'Materials Science'],
                semester: 1, branch: 'CSE', year: '1', downloads: 189, lastUpdated: '2026-01-22'
            },
            // Semester 2
            {
                id: 4,
                title: 'Engineering Mathematics - II Complete Notes',
                subject: 'Engineering Mathematics - II',
                description: 'Advanced calculus and differential equations',
                topics: ['Differential Equations', 'Transforms', 'Fourier Series', 'Vector Calculus'],
                semester: 2, branch: 'CSE', year: '1', downloads: 312, lastUpdated: '2026-01-20'
            },
            {
                id: 5,
                title: 'Applied Science - II Resource Box',
                subject: 'Applied Science - II',
                description: 'Advanced scientific principles for computing',
                topics: ['Quantum Physics', 'Semiconductors', 'Electrochemistry'],
                semester: 2, branch: 'CSE', year: '1', downloads: 210, lastUpdated: '2026-01-30'
            },
            // Semester 3
            {
                id: 6,
                title: 'Data Structures with C++',
                subject: 'Data Structures',
                description: 'Linear and non-linear data structures implementation',
                topics: ['Arrays', 'Linked Lists', 'Trees', 'Graphs', 'Sorting'],
                semester: 3, branch: 'CSE', year: '2', downloads: 412, lastUpdated: '2026-01-25'
            },
            {
                id: 7,
                title: 'Digital Logic Design Projects',
                subject: 'Digital Logic Design',
                description: 'Binary logic and digital circuit design',
                topics: ['Logic Gates', 'Boolen Algebra', 'Flip-Flops', 'Counters'],
                semester: 3, branch: 'CSE', year: '2', downloads: 267, lastUpdated: '2026-01-16'
            },
            {
                id: 8,
                title: 'Computer Architecture Handbook',
                subject: 'Computer Architecture',
                description: 'Internal structure and organization of computers',
                topics: ['CPU', 'Memory Hierarchy', 'I/O Organization', 'Pipelining'],
                semester: 3, branch: 'CSE', year: '2', downloads: 198, lastUpdated: '2026-01-14'
            },
            // Semester 4
            {
                id: 9,
                title: 'DBMS SQL Cheat Sheet',
                subject: 'Database Management Systems',
                description: 'Relational database design and SQL',
                topics: ['SQL', 'Normalization', 'Indexing', 'Transactions'],
                semester: 4, branch: 'CSE', year: '2', downloads: 245, lastUpdated: '2026-02-01'
            },
            {
                id: 10,
                title: 'Operating Systems Internals',
                subject: 'Operating Systems',
                description: 'OS concepts and administration',
                topics: ['Process Management', 'Memory', 'File Systems', 'Linux'],
                semester: 4, branch: 'CSE', year: '2', downloads: 276, lastUpdated: '2026-01-22'
            },
            {
                id: 11,
                title: 'OOPs with Java Masterclass',
                subject: 'OOPs with Java',
                description: 'Object oriented principles in Java',
                topics: ['Classes', 'Inheritance', 'Polymorphism', 'Interfaces'],
                semester: 4, branch: 'CSE', year: '2', downloads: 389, lastUpdated: '2026-02-05'
            },
            // Semester 5
            {
                id: 12,
                title: 'Software Engineering SDLC Guide',
                subject: 'Software Engineering',
                description: 'SDLC and software project management',
                topics: ['SDLC', 'Agile', 'Testing', 'UML'],
                semester: 5, branch: 'CSE', year: '3', downloads: 189, lastUpdated: '2026-01-25'
            },
            {
                id: 13,
                title: 'Computer Networks Protocols',
                subject: 'Computer Networks',
                description: 'Networking protocols and topology',
                topics: ['OSI Model', 'TCP/IP', 'Routing', 'Security'],
                semester: 5, branch: 'CSE', year: '3', downloads: 234, lastUpdated: '2026-02-10'
            },
            // Semester 6
            {
                id: 14,
                title: 'Cloud Computing Architecture',
                subject: 'Cloud Computing',
                description: 'Modern cloud architectures and services',
                topics: ['AWS', 'Virtualization', 'SaaS', 'Serverless'],
                semester: 6, branch: 'CSE', year: '3', downloads: 112, lastUpdated: '2026-02-15'
            },
            {
                id: 15,
                title: 'Management & Ethics Case Studies',
                subject: 'Management & Ethics',
                description: 'Professional ethics and management principles',
                topics: ['Ethics', 'Leadership', 'HRM', 'Entrepreneurship'],
                semester: 6, branch: 'CSE', year: '3', downloads: 89, lastUpdated: '2026-02-18'
            }
        ];
        // Save initial defaults and version
        localStorage.setItem('sgp_study_materials', JSON.stringify(defaults));
        localStorage.setItem('sgp_study_materials_version', CACHE_VERSION);
        return defaults;
    });

    const [selectedFile, setSelectedFile] = useState(null);
    const fileInputRef = useRef(null);

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
        }
    };

    const handleUpload = () => {
        if (!uploadForm.title || !uploadForm.description || !selectedFile) {
            alert('Please fill all required fields and select a file.');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const fileData = e.target.result;

            const newMaterial = {
                id: Date.now(),
                title: uploadForm.title,
                subject: uploadForm.subject,
                description: uploadForm.description,
                topics: uploadForm.topics ? uploadForm.topics.split(',').map(t => t.trim()) : [],
                content: uploadForm.content,
                semester: parseInt(uploadForm.semester),
                branch: uploadForm.branch,
                year: uploadForm.year,
                downloads: 0,
                lastUpdated: new Date().toISOString().split('T')[0],
                file: selectedFile.name,
                fileData: fileData // Store base64 data for viewing
            };

            const updatedMaterials = [newMaterial, ...materials];
            setMaterials(updatedMaterials);

            try {
                localStorage.setItem('sgp_study_materials', JSON.stringify(updatedMaterials));
            } catch (err) {
                console.error('Storage full, falling back to session-only for this file');
            }

            // Auto-switch dashboard filters to show the new upload
            setSelectedBranch(uploadForm.branch);
            setSelectedYear(uploadForm.year);
            setSelectedSem(uploadForm.semester.toString());
            setSelectedSubject('All');
            setSearchQuery('');

            setShowUploadModal(false);
            setUploadForm({
                title: '',
                subject: 'Data Structures',
                description: '',
                topics: '',
                content: '',
                semester: '1',
                branch: 'CSE',
                year: '1'
            });
            setSelectedFile(null);
            alert('Material uploaded successfully! It is now available for viewing and download.');
        };
        reader.readAsDataURL(selectedFile);
    };

    const handleDelete = (id) => {
        if (window.confirm('🚨 Are you sure you want to PERMANENTLY delete this material? This cannot be undone.')) {
            const updatedMaterials = materials.filter(m => m.id !== id);
            setMaterials(updatedMaterials);
            localStorage.setItem('sgp_study_materials', JSON.stringify(updatedMaterials));
        }
    };

    const handleViewOrDownload = (material, type) => {
        if (type === 'view') {
            setPreviewingMaterial(material);
            return;
        }

        if (type === 'download') {
            // Generate a professional structured document
            const timestamp = new Date().toLocaleString();
            const structuredContent = `
================================================================================
          SANJAY GANDHI POLYTECHNIC, BALLARI - ACADEMIC RESOURCE
================================================================================

TITLE:       ${material.title.toUpperCase()}
CATEGORY:    ${material.category}
BRANCH:      ${material.branch}
SEMESTER:    ${material.semester}
YEAR:        ${material.year}
DOWNLOADED:  ${timestamp}

--------------------------------------------------------------------------------
DESCRIPTION
--------------------------------------------------------------------------------
${material.description}

--------------------------------------------------------------------------------
CORE TOPICS COVERED
--------------------------------------------------------------------------------
${material.topics.map(t => `• ${t}`).join('\n')}

--------------------------------------------------------------------------------
RESOURCE CONTENT
--------------------------------------------------------------------------------
${material.content || 'Detailed notes are available through the institutional portal view.'}

================================================================================
© 2026 SGP Ballari. For educational use only. Unauthorised distribution prohibited.
================================================================================
`;
            const blob = new Blob([structuredContent], { type: 'text/plain' });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `SGP_Resource_${material.title.replace(/\s+/g, '_')}.txt`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);

            const updatedMaterials = materials.map(m =>
                m.id === material.id ? { ...m, downloads: m.downloads + 1 } : m
            );
            setMaterials(updatedMaterials);
            localStorage.setItem('sgp_study_materials', JSON.stringify(updatedMaterials));
        }

        if (type === 'open') {
            // If we have actual file data (uploaded PDF/Image/Doc), open it directly
            if (material.fileData) {
                const newWindow = window.open();
                if (newWindow) {
                    newWindow.document.write(`
                        <html>
                            <head><title>Viewing: ${material.file}</title></head>
                            <body style="margin:0; padding:0; background: #525659;">
                                <embed src="${material.fileData}" width="100%" height="100%" type="application/pdf">
                            </body>
                        </html>
                    `);
                    return;
                }
            }

            const fallbackContent = `No detailed notes available yet.\n\nDescription: ${material.description}\n\nTopics: ${material.topics.join(', ')}`;
            const notesContent = (material.content || fallbackContent).replace(/\n/g, '<br/>');

            const htmlContent = `
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>${material.title} - Institutional Resource</title>
                    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&family=Inter:wght@400;500;700&display=swap" rel="stylesheet">
                    <style>
                        :root {
                            --primary: #1e3a8a;
                            --secondary: #d4a017;
                            --text-main: #0f172a;
                            --text-muted: #475569;
                            --bg: #ffffff;
                        }
                        body {
                            margin: 0;
                            padding: 0;
                            font-family: 'Inter', sans-serif;
                            line-height: 1.8;
                            color: var(--text-main);
                            background-color: #f1f5f9;
                        }
                        @page { size: A4; margin: 2cm; }
                        .paper {
                            max-width: 800px;
                            margin: 40px auto;
                            background: white;
                            padding: 80px;
                            box-shadow: 0 0 30px rgba(0,0,0,0.1);
                            position: relative;
                        }
                        .institution-header {
                            text-align: center;
                            border-bottom: 3px double #e2e8f0;
                            padding-bottom: 30px;
                            margin-bottom: 40px;
                        }
                        .inst-name {
                            font-family: 'Outfit', sans-serif;
                            font-size: 28px;
                            font-weight: 900;
                            color: var(--primary);
                            letter-spacing: -0.01em;
                            margin: 0;
                        }
                        .inst-sub {
                            font-size: 11px;
                            font-weight: 800;
                            color: var(--secondary);
                            text-transform: uppercase;
                            letter-spacing: 0.3em;
                            margin-top: 5px;
                        }
                        .document-info {
                            display: flex;
                            justify-content: space-between;
                            font-size: 13px;
                            font-weight: 700;
                            color: var(--text-muted);
                            margin-bottom: 50px;
                            text-transform: uppercase;
                        }
                        .title-block {
                            margin-bottom: 40px;
                        }
                        .material-title {
                            font-family: 'Outfit', sans-serif;
                            font-size: 36px;
                            font-weight: 800;
                            line-height: 1.1;
                            margin: 0 0 15px 0;
                        }
                        .topics-grid {
                            display: flex;
                            flex-wrap: wrap;
                            gap: 10px;
                            margin: 30px 0;
                        }
                        .topic-tag {
                            background: #f8fafc;
                            border: 1px solid #e2e8f0;
                            padding: 5px 15px;
                            border-radius: 4px;
                            font-size: 13px;
                            font-weight: 600;
                        }
                        h4 {
                            font-family: 'Outfit', sans-serif;
                            font-size: 18px;
                            font-weight: 800;
                            color: var(--primary);
                            border-left: 4px solid var(--secondary);
                            padding-left: 15px;
                            margin: 40px 0 20px 0;
                        }
                        .notes-body {
                            font-size: 16px;
                            white-space: pre-wrap;
                            color: #334155;
                        }
                        .footer {
                            margin-top: 80px;
                            padding-top: 20px;
                            border-top: 1px solid #e2e8f0;
                            text-align: center;
                            font-size: 11px;
                            color: #94a3b8;
                            font-weight: 600;
                        }
                        .watermark {
                            position: fixed;
                            top: 50%;
                            left: 50%;
                            transform: translate(-50%, -50%) rotate(-45deg);
                            font-size: 100px;
                            font-weight: 900;
                            color: rgba(30, 58, 138, 0.03);
                            pointer-events: none;
                            z-index: 0;
                            white-space: nowrap;
                        }
                    </style>
                </head>
                <body>
                    <div class="watermark">SGP BALLARI</div>
                    <div class="paper">
                        <div class="institution-header">
                            <h1 class="inst-name">SANJAY GANDHI POLYTECHNIC</h1>
                            <div class="inst-sub">Technical Excellence Hub • Ballari</div>
                        </div>
                        <div class="document-info">
                            <span>Branch: ${material.branch}</span>
                            <span>Semester: ${material.semester}</span>
                            <span>Batch: 2026-27</span>
                        </div>
                        <div class="title-block">
                            <h2 class="material-title">${material.title}</h2>
                            <p style="color: #64748b; font-style: italic;">${material.description}</p>
                        </div>
                        
                        <h4>CORE TOPICS</h4>
                        <div class="topics-grid">
                            ${material.topics.map(t => `<div class="topic-tag">${t}</div>`).join('')}
                        </div>

                        <h4>ACADEMIC NOTES</h4>
                        <div class="notes-body">
                            ${notesContent}
                        </div>

                        <div class="footer">
                            OFFICIAL ACADEMIC RESOURCE • GENERATED ON ${new Date().toLocaleDateString()}
                            <br/>© 2026 SGP Ballari. All Rights Reserved.
                        </div>
                    </div>
                </body>
                </html>
            `;
            const blob = new Blob([htmlContent], { type: 'text/html' });
            const url = window.URL.createObjectURL(blob);
            window.open(url, '_blank');
        }
    };

    // Filter materials based on search, subject, branch, and year
    const filteredMaterials = (materials || []).filter(material => {
        const matchesSearch = material.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            material.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            material.topics?.some(topic => topic.toLowerCase().includes(searchQuery.toLowerCase()));

        // Match either the specific subject property or show all if "All" is selected
        const matchesSubject = selectedSubject === 'All' || material.subject === selectedSubject;
        const matchesBranch = material.branch === selectedBranch;
        const matchesYear = material.year?.toString() === selectedYear?.toString();
        const matchesSem = selectedSem === 'All' || material.semester?.toString() === selectedSem?.toString();

        return matchesSearch && matchesSubject && matchesBranch && matchesYear && matchesSem;
    });

    return (
        <div style={{ width: '100%' }}>
            {/* Header Section */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '900', color: 'var(--text-main)', letterSpacing: '-0.03em', marginBottom: '0.5rem' }}>
                        Study <span style={{ color: 'var(--primary)' }}>Material</span>
                    </h1>
                    <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', fontWeight: '500' }}>
                        {role === 'faculty' ? 'Upload and manage study materials for students' : 'Access comprehensive notes, tutorials, and resources for all subjects'}
                    </p>
                </div>

                {/* Upload Button - Faculty Only */}
                {role === 'faculty' && (
                    <button
                        onClick={() => setShowUploadModal(true)}
                        className="btn-primary"
                        style={{
                            padding: '0.875rem 1.5rem',
                            fontSize: '0.95rem',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                        }}
                    >
                        <Plus size={20} />
                        Upload Material
                    </button>
                )}
            </div>

            {/* Upload Modal - Faculty Only */}
            <AnimatePresence>
                {showUploadModal && role === 'faculty' && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: 'rgba(0,0,0,0.5)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 1000,
                            padding: '1rem'
                        }}
                        onClick={() => setShowUploadModal(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            style={{
                                background: 'white',
                                borderRadius: '20px',
                                padding: '2rem',
                                maxWidth: '600px',
                                width: '100%',
                                maxHeight: '90vh',
                                overflowY: 'auto'
                            }}
                        >
                            {/* Modal Header */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                                <h2 style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-main)' }}>
                                    Upload Study Material
                                </h2>
                                <button
                                    onClick={() => setShowUploadModal(false)}
                                    style={{
                                        background: '#f1f5f9',
                                        border: 'none',
                                        borderRadius: '8px',
                                        padding: '0.5rem',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}
                                >
                                    <X size={20} color="#64748b" />
                                </button>
                            </div>

                            {/* Upload Form */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                        Material Title *
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Data Structures with Python"
                                        value={uploadForm.title}
                                        onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                                        style={{
                                            width: '100%',
                                            padding: '0.75rem',
                                            borderRadius: '12px',
                                            border: '1px solid var(--border)',
                                            background: '#f8fafc',
                                            fontWeight: '600',
                                            outline: 'none'
                                        }}
                                    />
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                            Branch *
                                        </label>
                                        <select
                                            value={uploadForm.branch}
                                            onChange={(e) => setUploadForm({ ...uploadForm, branch: e.target.value })}
                                            style={{
                                                width: '100%',
                                                padding: '0.75rem',
                                                borderRadius: '12px',
                                                border: '1px solid var(--border)',
                                                background: '#f8fafc',
                                                fontWeight: '600',
                                                outline: 'none',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            {branches?.map(branch => (
                                                <option key={branch.id} value={branch.id}>{branch.id}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                            Year *
                                        </label>
                                        <select
                                            value={uploadForm.year}
                                            onChange={(e) => setUploadForm({ ...uploadForm, year: e.target.value })}
                                            style={{
                                                width: '100%',
                                                padding: '0.75rem',
                                                borderRadius: '12px',
                                                border: '1px solid var(--border)',
                                                background: '#f8fafc',
                                                fontWeight: '600',
                                                outline: 'none',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            {years.map(year => (
                                                <option key={year.id} value={year.id}>{year.name}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                            Semester *
                                        </label>
                                        <select
                                            value={uploadForm.semester}
                                            onChange={(e) => setUploadForm({ ...uploadForm, semester: e.target.value })}
                                            style={{
                                                width: '100%',
                                                padding: '0.75rem',
                                                borderRadius: '12px',
                                                border: '1px solid var(--border)',
                                                background: '#f8fafc',
                                                fontWeight: '600',
                                                outline: 'none',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            {[1, 2, 3, 4, 5, 6].map(sem => (
                                                <option key={sem} value={sem}>Sem {sem}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                        Subject *
                                    </label>
                                    <select
                                        value={uploadForm.subject}
                                        onChange={(e) => setUploadForm({ ...uploadForm, subject: e.target.value })}
                                        style={{
                                            width: '100%',
                                            padding: '0.75rem',
                                            borderRadius: '12px',
                                            border: '1px solid var(--border)',
                                            background: '#f8fafc',
                                            fontWeight: '600',
                                            outline: 'none',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        {cseSubjects.filter(s => s !== 'All').map(sub => (
                                            <option key={sub} value={sub}>{sub}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                        Description *
                                    </label>
                                    <textarea
                                        placeholder="Brief description of the material content..."
                                        value={uploadForm.description}
                                        onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })}
                                        rows={3}
                                        style={{
                                            width: '100%',
                                            padding: '0.75rem',
                                            borderRadius: '12px',
                                            border: '1px solid var(--border)',
                                            background: '#f8fafc',
                                            fontWeight: '600',
                                            outline: 'none',
                                            resize: 'vertical',
                                            fontFamily: 'inherit'
                                        }}
                                    />
                                </div>

                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                        Topics (comma-separated) *
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Arrays, Linked Lists, Trees, Graphs"
                                        value={uploadForm.topics}
                                        onChange={(e) => setUploadForm({ ...uploadForm, topics: e.target.value })}
                                        style={{
                                            width: '100%',
                                            padding: '0.75rem',
                                            borderRadius: '12px',
                                            border: '1px solid var(--border)',
                                            background: '#f8fafc',
                                            fontWeight: '600',
                                            outline: 'none'
                                        }}
                                    />
                                </div>

                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                        Full Notes Content (Optional)
                                    </label>
                                    <textarea
                                        placeholder="Enter the actual notes content that students will see when they click 'View Notes'..."
                                        value={uploadForm.content}
                                        onChange={(e) => setUploadForm({ ...uploadForm, content: e.target.value })}
                                        rows={6}
                                        style={{
                                            width: '100%',
                                            padding: '0.75rem',
                                            borderRadius: '12px',
                                            border: '1px solid var(--border)',
                                            background: '#f8fafc',
                                            fontWeight: '600',
                                            outline: 'none',
                                            resize: 'vertical',
                                            fontFamily: 'inherit'
                                        }}
                                    />
                                </div>

                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                        Upload File *
                                    </label>
                                    <div
                                        onClick={() => fileInputRef.current?.click()}
                                        style={{
                                            border: selectedFile ? '2px solid var(--primary)' : '2px dashed var(--border)',
                                            borderRadius: '12px',
                                            padding: '2rem',
                                            textAlign: 'center',
                                            background: selectedFile ? 'var(--primary-light)' : '#f8fafc',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s'
                                        }}
                                    >
                                        <input
                                            type="file"
                                            ref={fileInputRef}
                                            onChange={handleFileSelect}
                                            style={{ display: 'none' }}
                                            accept=".pdf,.doc,.docx"
                                        />
                                        {selectedFile ? (
                                            <>
                                                <File size={32} color="var(--primary)" style={{ margin: '0 auto 0.5rem' }} />
                                                <p style={{ color: 'var(--text-main)', fontWeight: '700', fontSize: '0.9rem' }}>
                                                    {selectedFile.name}
                                                </p>
                                                <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '0.25rem' }}>
                                                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • Ready to upload
                                                </p>
                                            </>
                                        ) : (
                                            <>
                                                <Upload size={32} color="var(--primary)" style={{ margin: '0 auto 0.5rem' }} />
                                                <p style={{ color: 'var(--text-muted)', fontWeight: '600', fontSize: '0.9rem' }}>
                                                    Click to upload or drag and drop
                                                </p>
                                                <p style={{ color: '#94a3b8', fontSize: '0.75rem', marginTop: '0.25rem' }}>
                                                    PDF, DOC, DOCX (Max 10MB)
                                                </p>
                                            </>
                                        )}
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                    <button
                                        onClick={() => setShowUploadModal(false)}
                                        style={{
                                            flex: 1,
                                            padding: '0.875rem',
                                            borderRadius: '12px',
                                            border: '1px solid var(--border)',
                                            background: 'white',
                                            color: 'var(--text-muted)',
                                            fontWeight: '700',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleUpload}
                                        className="btn-primary"
                                        style={{
                                            flex: 2,
                                            padding: '0.875rem',
                                            borderRadius: '12px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '0.5rem'
                                        }}
                                    >
                                        <Save size={18} />
                                        Upload Material
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Notes Preview Modal */}
            <AnimatePresence>
                {previewingMaterial && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed',
                            top: 0, left: 0, right: 0, bottom: 0,
                            background: 'rgba(15, 23, 42, 0.9)',
                            backdropFilter: 'blur(8px)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 2000,
                            padding: '2rem'
                        }}
                        onClick={() => setPreviewingMaterial(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            style={{
                                background: 'white',
                                borderRadius: '24px',
                                width: '100%',
                                maxWidth: '1000px',
                                height: '90vh',
                                display: 'flex',
                                flexDirection: 'column',
                                overflow: 'hidden',
                                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                            }}
                        >
                            {/* Preview Header */}
                            <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ padding: '0.75rem', borderRadius: '12px', background: 'var(--primary-light)' }}>
                                        <FileText size={24} color="var(--primary)" />
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0f172a' }}>{previewingMaterial.title}</h3>
                                        <p style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600' }}>{previewingMaterial.file} • Viewing as Student</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '0.75rem' }}>
                                    <button
                                        onClick={() => handleViewOrDownload(previewingMaterial, 'open')}
                                        style={{
                                            padding: '0.6rem 1.25rem',
                                            borderRadius: '12px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            fontSize: '0.9rem',
                                            background: 'white',
                                            border: '1px solid #e2e8f0',
                                            color: '#0f172a',
                                            fontWeight: '700',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        <Eye size={18} /> Open File
                                    </button>
                                    <button
                                        onClick={() => handleViewOrDownload(previewingMaterial, 'download')}
                                        className="btn-primary"
                                        style={{ padding: '0.6rem 1.25rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}
                                    >
                                        <Download size={18} /> Download
                                    </button>
                                    <button
                                        onClick={() => setPreviewingMaterial(null)}
                                        style={{ padding: '0.6rem', background: '#e2e8f0', color: '#475569', borderRadius: '12px', border: 'none', cursor: 'pointer' }}
                                    >
                                        <X size={20} />
                                    </button>
                                </div>
                            </div>

                            {/* Preview Content Area */}
                            <div style={{ flex: 1, overflowY: 'auto', padding: '3rem', background: '#f1f5f9', display: 'flex', justifyContent: 'center' }}>
                                <div style={{
                                    background: 'white',
                                    width: '100%',
                                    maxWidth: '800px',
                                    minHeight: '100%',
                                    padding: '4rem',
                                    borderRadius: '4px',
                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                                    fontFamily: 'system-ui, -apple-system, sans-serif'
                                }}>
                                    <div style={{ textAlign: 'center', marginBottom: '3rem', borderBottom: '2px solid #f1f5f9', paddingBottom: '2rem' }}>
                                        <h1 style={{ fontSize: '2rem', fontWeight: '800', color: '#0f172a', marginBottom: '1rem' }}>{previewingMaterial.title}</h1>
                                        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', color: '#64748b', fontWeight: '700', fontSize: '0.9rem' }}>
                                            <span>Branch: {previewingMaterial.branch}</span>
                                            <span>|</span>
                                            <span>Semester: {previewingMaterial.semester}</span>
                                        </div>
                                    </div>

                                    <div style={{ color: '#1e293b', lineHeight: '1.8' }}>
                                        <p style={{ fontSize: '1.1rem', marginBottom: '2rem', color: '#475569', fontStyle: 'italic' }}>{previewingMaterial.description}</p>

                                        <h4 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0f172a', marginBottom: '1rem' }}>Core Topics:</h4>
                                        <ul style={{ marginBottom: '2rem' }}>
                                            {previewingMaterial.topics.map((t, i) => <li key={i} style={{ marginBottom: '0.5rem' }}>{t}</li>)}
                                        </ul>

                                        {previewingMaterial.content ? (
                                            <div style={{
                                                padding: '2.5rem',
                                                background: '#f8fafc',
                                                borderRadius: '16px',
                                                border: '1px solid #e2e8f0',
                                                whiteSpace: 'pre-wrap',
                                                fontSize: '1rem',
                                                color: '#334155'
                                            }}>
                                                {previewingMaterial.content}
                                            </div>
                                        ) : (
                                            <div style={{ padding: '2.5rem', background: '#f8fafc', borderRadius: '16px', border: '1px solid #e2e8f0', color: '#475569' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', color: '#1e3a8a' }}>
                                                    <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(30, 58, 138, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                        <FileText size={24} />
                                                    </div>
                                                    <div>
                                                        <h5 style={{ fontWeight: '900', fontSize: '1.25rem', margin: 0, color: '#0f172a' }}>Quick Resource Summary</h5>
                                                        <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase' }}>Available as Institutional Document</span>
                                                    </div>
                                                </div>

                                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                                                    <div style={{ padding: '1.25rem', background: 'white', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
                                                        <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: '800', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Resource Identity</span>
                                                        <p style={{ margin: 0, fontSize: '0.95rem', fontWeight: '700', color: '#0f172a' }}>{previewingMaterial.file}</p>
                                                    </div>
                                                    <div style={{ padding: '1.25rem', background: 'white', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
                                                        <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: '800', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Security Level</span>
                                                        <p style={{ margin: 0, fontSize: '0.95rem', fontWeight: '700', color: '#16a34a' }}>Institutional Access Only</p>
                                                    </div>
                                                </div>

                                                <p style={{ lineHeight: '1.8', color: '#334155', fontWeight: '500', marginBottom: '2rem' }}>
                                                    You are currently viewing a secured academic document. For the full immersive study experience, including interactive diagrams and detailed practical examples, please use the <strong>Open File</strong> option above or download for offline access.
                                                </p>

                                                <div style={{ padding: '1.25rem', background: '#fffbeb', borderRadius: '12px', border: '1px solid #fcd34d', fontSize: '0.9rem', color: '#92400e', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                    <Info size={18} />
                                                    <span><strong>Note:</strong> Downloaded materials are for personal educational use within the SGP portal environment.</span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Search and Filter Bar */}
            <div style={{
                display: 'flex',
                gap: '1rem',
                marginBottom: '2rem',
                flexWrap: 'wrap',
                background: 'white',
                padding: '1.5rem',
                borderRadius: '16px',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-sm)'
            }}>
                {/* Search Input */}
                <div style={{ flex: '1', minWidth: '250px', position: 'relative' }}>
                    <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search materials, topics..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '0.75rem 1rem 0.75rem 3rem',
                            borderRadius: '12px',
                            border: '1px solid var(--border)',
                            background: '#f8fafc',
                            fontWeight: '600',
                            outline: 'none'
                        }}
                    />
                </div>

                {/* Branch Filter */}
                <div style={{ minWidth: '180px' }}>
                    <select
                        value={selectedBranch}
                        onChange={(e) => setSelectedBranch(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '0.75rem 1rem',
                            borderRadius: '12px',
                            border: '1px solid var(--border)',
                            background: '#f8fafc',
                            fontWeight: '600',
                            outline: 'none',
                            cursor: 'pointer'
                        }}
                    >
                        {branches.map(branch => (
                            <option key={branch.id} value={branch.id}>{branch.name}</option>
                        ))}
                    </select>
                </div>

                {/* Year Filter */}
                <div style={{ minWidth: '140px' }}>
                    <select
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '0.75rem 1rem',
                            borderRadius: '12px',
                            border: '1px solid var(--border)',
                            background: '#f8fafc',
                            fontWeight: '600',
                            outline: 'none',
                            cursor: 'pointer'
                        }}
                    >
                        {years.map(year => (
                            <option key={year.id} value={year.id}>{year.name}</option>
                        ))}
                    </select>
                </div>

                {/* Semester Filter */}
                <div style={{ minWidth: '140px' }}>
                    <select
                        value={selectedSem}
                        onChange={(e) => setSelectedSem(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '0.75rem 1rem',
                            borderRadius: '12px',
                            border: '1px solid var(--border)',
                            background: '#f8fafc',
                            fontWeight: '600',
                            outline: 'none',
                            cursor: 'pointer'
                        }}
                    >
                        <option value="All">All Semesters</option>
                        {[1, 2, 3, 4, 5, 6].map(sem => (
                            <option key={sem} value={sem.toString()}>Semester {sem}</option>
                        ))}
                    </select>
                </div>

                {/* Subject Filter (Curriculum Aligned) */}
                <div style={{ position: 'relative', minWidth: '240px' }}>
                    <Filter size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
                    <select
                        value={selectedSubject}
                        onChange={(e) => setSelectedSubject(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '0.75rem 1rem 0.75rem 3rem',
                            borderRadius: '12px',
                            border: '1px solid var(--border)',
                            background: '#f8fafc',
                            fontWeight: '600',
                            outline: 'none',
                            cursor: 'pointer'
                        }}
                    >
                        {cseSubjects.map(sub => (
                            <option key={sub} value={sub}>{sub === 'All' ? 'All Subjects' : sub}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Results Count */}
            <div style={{ marginBottom: '1.5rem', color: 'var(--text-muted)', fontWeight: '600', fontSize: '0.9rem' }}>
                Showing {filteredMaterials.length} {filteredMaterials.length === 1 ? 'material' : 'materials'}
            </div>

            {/* Study Materials Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
                {filteredMaterials.map((material, index) => (
                    <motion.div
                        key={material.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ y: -5, boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)' }}
                        style={{
                            background: 'white',
                            borderRadius: '20px',
                            border: '1px solid var(--border)',
                            padding: '1.75rem',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        {/* Header */}
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '12px',
                                background: 'var(--primary-light)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0
                            }}>
                                <BookOpen size={24} color="var(--primary)" />
                            </div>
                            <div style={{ flex: 1 }}>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '0.25rem', lineHeight: '1.3' }}>
                                    {material.title}
                                </h3>
                                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                                    <span style={{
                                        fontSize: '0.65rem',
                                        fontWeight: '700',
                                        color: 'white',
                                        background: 'var(--primary)',
                                        padding: '0.2rem 0.6rem',
                                        borderRadius: '20px',
                                        textTransform: 'uppercase'
                                    }}>
                                        {material.subject}
                                    </span>
                                    <span style={{
                                        fontSize: '0.65rem',
                                        fontWeight: '700',
                                        color: 'var(--primary)',
                                        background: 'var(--primary-light)',
                                        padding: '0.2rem 0.6rem',
                                        borderRadius: '20px',
                                        textTransform: 'uppercase'
                                    }}>
                                        Semester {material.semester}
                                    </span>
                                </div>
                            </div>
                            {role === 'faculty' && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleDelete(material.id);
                                    }}
                                    style={{
                                        background: 'rgba(239, 68, 68, 0.05)',
                                        border: '1px solid rgba(239, 68, 68, 0.1)',
                                        borderRadius: '8px',
                                        padding: '0.5rem',
                                        cursor: 'pointer',
                                        color: '#ef4444',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        transition: 'all 0.2s'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = '#ef4444';
                                        e.currentTarget.style.color = 'white';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = 'rgba(239, 68, 68, 0.05)';
                                        e.currentTarget.style.color = '#ef4444';
                                    }}
                                    title="Delete Material"
                                >
                                    <Trash2 size={16} />
                                </button>
                            )}
                        </div>

                        {/* Description */}
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1rem' }}>
                            {material.description}
                        </p>

                        {/* Topics */}
                        <div style={{ marginBottom: '1rem' }}>
                            <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                                Topics Covered
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                {material.topics.slice(0, 3).map((topic, idx) => (
                                    <span key={idx} style={{
                                        fontSize: '0.75rem',
                                        fontWeight: '600',
                                        color: '#64748b',
                                        background: '#f1f5f9',
                                        padding: '0.35rem 0.75rem',
                                        borderRadius: '8px'
                                    }}>
                                        {topic}
                                    </span>
                                ))}
                                {material.topics.length > 3 && (
                                    <span style={{
                                        fontSize: '0.75rem',
                                        fontWeight: '600',
                                        color: '#64748b',
                                        background: '#f1f5f9',
                                        padding: '0.35rem 0.75rem',
                                        borderRadius: '8px'
                                    }}>
                                        +{material.topics.length - 3} more
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Footer */}
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            paddingTop: '1rem',
                            borderTop: '1px solid var(--border)'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: '600' }}>
                                <Download size={14} />
                                {material.downloads} downloads
                            </div>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleViewOrDownload(material, 'view');
                                }}
                                className="btn-primary"
                                style={{
                                    padding: '0.5rem 1rem',
                                    fontSize: '0.85rem',
                                    borderRadius: '10px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem'
                                }}
                            >
                                <FileText size={16} />
                                View Notes
                            </button>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleViewOrDownload(material, 'download');
                                }}
                                style={{
                                    padding: '0.5rem',
                                    borderRadius: '10px',
                                    border: '1px solid var(--border)',
                                    background: 'white',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    color: 'var(--text-muted)'
                                }}
                                title="Download Material"
                            >
                                <Download size={18} />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* No Results */}
            {filteredMaterials.length === 0 && (
                <div style={{
                    textAlign: 'center',
                    padding: '4rem 2rem',
                    background: 'white',
                    borderRadius: '20px',
                    border: '1px solid var(--border)'
                }}>
                    <div style={{
                        width: '80px',
                        height: '80px',
                        background: '#f1f5f9',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1.5rem',
                        color: '#94a3b8'
                    }}>
                        <BookOpen size={36} />
                    </div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                        No materials found
                    </h3>
                    <p style={{ color: 'var(--text-muted)', fontWeight: '500', marginBottom: '1.5rem' }}>
                        Try adjusting your search or filter criteria
                    </p>
                    <button
                        onClick={() => {
                            setSelectedBranch('CSE');
                            setSelectedYear('1');
                            setSelectedSem('All');
                            setSelectedSubject('All');
                            setSearchQuery('');
                        }}
                        style={{
                            padding: '0.75rem 1.5rem',
                            borderRadius: '12px',
                            border: '1px solid var(--primary)',
                            background: 'white',
                            color: 'var(--primary)',
                            fontWeight: '700',
                            cursor: 'pointer'
                        }}
                    >
                        Clear All Filters
                    </button>
                </div>
            )}
        </div>
    );
};

export default StudyMaterial;
