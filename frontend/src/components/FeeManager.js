import React, { useState, useMemo } from 'react';
import { STUDENTS } from '../utils/studentData';
import { motion, AnimatePresence } from 'framer-motion';
import {
    DollarSign, CheckCircle, Clock, Users, Search, Filter,
    ChevronDown, AlertCircle, TrendingUp, Download, RefreshCw, Printer
} from 'lucide-react';

// ─── Print Receipt Helper ─────────────────────────────────────────────────────
const printReceipt = (fee, studentName) => {
    const receiptHTML = `
        <html>
        <head>
            <title>Fee Receipt</title>
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;900&display=swap');
                * { box-sizing: border-box; margin: 0; padding: 0; }
                body { font-family: 'Outfit', sans-serif; padding: 40px; color: #0f172a; background: white; }
                .header { text-align: center; border-bottom: 3px solid #2563eb; padding-bottom: 20px; margin-bottom: 28px; }
                .logo { font-size: 22px; font-weight: 900; color: #2563eb; letter-spacing: -0.03em; }
                .subtitle { font-size: 11px; color: #64748b; font-weight: 700; text-transform: uppercase; letter-spacing: 0.12em; margin-top: 4px; }
                .badge { display: inline-block; background: #d1fae5; color: #065f46; font-size: 11px; font-weight: 800; padding: 4px 14px; border-radius: 999px; margin-top: 10px; }
                .title { font-size: 18px; font-weight: 900; text-align: center; margin-bottom: 28px; color: #0f172a; }
                .row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #f1f5f9; }
                .row:last-of-type { border-bottom: none; }
                .label { font-size: 12px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.08em; }
                .value { font-size: 14px; font-weight: 800; color: #0f172a; }
                .amount-row { background: #eff6ff; border-radius: 12px; padding: 16px 20px; margin: 20px 0; display: flex; justify-content: space-between; align-items: center; }
                .amount-label { font-size: 13px; font-weight: 700; color: #2563eb; }
                .amount-value { font-size: 24px; font-weight: 900; color: #1d4ed8; }
                .footer { text-align: center; margin-top: 32px; font-size: 11px; color: #94a3b8; font-weight: 600; border-top: 1px solid #f1f5f9; padding-top: 20px; }
                .receipt-id { font-size: 11px; color: #94a3b8; font-weight: 700; text-align: right; margin-bottom: 20px; }
            </style>
        </head>
        <body>
            <div class="header">
                <div class="logo">SGP BALLARI</div>
                <div class="subtitle">Polytechnic College — Academic Portal</div>
                <div class="badge">✓ OFFICIAL FEE RECEIPT</div>
            </div>
            <div class="title">Payment Confirmation</div>
            <div class="receipt-id">Receipt No: REC-${fee.id}-${new Date().getFullYear()}</div>
            <div class="row"><span class="label">Student Name</span><span class="value">${studentName}</span></div>
            <div class="row"><span class="label">USN / Roll No</span><span class="value">${fee.usn}</span></div>
            <div class="row"><span class="label">Department</span><span class="value">${fee.dept}</span></div>
            <div class="row"><span class="label">Semester</span><span class="value">${fee.sem}</span></div>
            <div class="row"><span class="label">Academic Year</span><span class="value">2025–2026</span></div>
            <div class="row"><span class="label">Due Date</span><span class="value">${fee.dueDate}</span></div>
            <div class="row"><span class="label">Payment Status</span><span class="value" style="color:#059669">✓ PAID</span></div>
            <div class="amount-row">
                <span class="amount-label">Total Amount Paid</span>
                <span class="amount-value">${new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(fee.amount)}</span>
            </div>
            <div class="footer">
                <p>This is a computer-generated receipt and does not require a physical signature.</p>
                <p style="margin-top:6px">Generated on: ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
                <p style="margin-top:6px">© ${new Date().getFullYear()} SGP Ballari Polytechnic. All Rights Reserved.</p>
            </div>
        </body>
        </html>
    `;
    const win = window.open('', '_blank', 'width=700,height=850');
    win.document.write(receiptHTML);
    win.document.close();
    win.focus();
    setTimeout(() => { win.print(); }, 500);
};

// ─── Default seed data ────────────────────────────────────────────────────────
const DEFAULT_FEES = STUDENTS.map((s, idx) => {
    // Distribute students across 3 years and 6 semesters for demo
    const year = (idx % 3) + 1; // 1, 2, 3
    const sem = ((year - 1) * 2) + (idx % 2) + 1; // 1st-6th
    const ordinal = (n) => {
        const s = ["th", "st", "nd", "rd"],
            v = n % 100;
        return n + (s[(v - 20) % 10] || s[v] || s[0]);
    };

    // Improved distribution: Every student has a 70% chance of being 'Paid'
    // but ensure at least some are 'Pending' for demo variety
    const status = (idx % 4 === 0) ? 'Pending' : 'Paid';

    return {
        id: s.id,
        studentName: s.name,
        usn: s.usn,
        dept: 'CSE', // Default dept as seen in screenshot
        section: s.section, // Added section property
        year: `${ordinal(year)} Year`,
        sem: `${ordinal(sem)}`,
        amount: 45000,
        dueDate: '2026-06-30',
        status: status
    };
});

// ─── Helpers ──────────────────────────────────────────────────────────────────
const currency = (n) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const StatusBadge = ({ status }) => (
    <span style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.4rem',
        padding: '0.35rem 0.85rem',
        borderRadius: '999px',
        fontSize: '0.78rem',
        fontWeight: '800',
        background: status === 'Paid' ? '#d1fae5' : '#fef3c7',
        color: status === 'Paid' ? '#065f46' : '#92400e',
    }}>
        {status === 'Paid'
            ? <CheckCircle size={13} />
            : <Clock size={13} />}
        {status}
    </span>
);

// ─── Summary Card ─────────────────────────────────────────────────────────────
const SummaryCard = ({ icon: Icon, label, value, bg, iconColor, sub, onClick, active }) => (
    <motion.div
        whileHover={onClick ? { y: -4, boxShadow: '0 12px 20px -8px rgba(0,0,0,0.1)', borderColor: '#2563eb' } : {}}
        whileTap={onClick ? { scale: 0.98 } : {}}
        onClick={onClick}
        style={{
            background: 'white', padding: '1.5rem', borderRadius: '20px',
            border: active ? '2px solid #2563eb' : '1px solid #e2e8f0',
            display: 'flex', alignItems: 'center', gap: '1.25rem',
            cursor: onClick ? 'pointer' : 'default',
            transition: 'border-color 0.2s, box-shadow 0.2s',
            boxShadow: active ? '0 8px 16px -4px rgba(37,99,235,0.15)' : 'none'
        }}
    >
        <div style={{
            width: '52px', height: '52px', background: bg, borderRadius: '14px',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
        }}>
            <Icon size={24} color={iconColor} />
        </div>
        <div>
            <div style={{ fontSize: '0.82rem', fontWeight: '700', color: '#64748b', marginBottom: '0.2rem' }}>{label}</div>
            <div style={{ fontSize: '1.6rem', fontWeight: '900', color: '#0f172a', lineHeight: 1 }}>{value}</div>
            {sub && <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '600', marginTop: '0.2rem' }}>{sub}</div>}
        </div>
    </motion.div>
);

// ─── CSV Download Helper ─────────────────────────────────────────────────────
const downloadCSV = (data, filename) => {
    const headers = ['Student Name', 'USN', 'Department', 'Year', 'Semester', 'Amount (INR)', 'Due Date', 'Status'];
    const rows = data.map(f => [
        `"${f.studentName}"`,
        f.usn,
        f.dept,
        f.year,
        f.sem,
        f.amount,
        f.dueDate,
        f.status
    ]);
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
};

// ─── Admin View ───────────────────────────────────────────────────────────────
const AdminFeeView = ({ fees, setFees, readOnly = false }) => {
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');
    const [filterDept, setFilterDept] = useState('All');
    const [filterYear, setFilterYear] = useState('All');
    const [filterSem, setFilterSem] = useState('All');
    const [filterSection, setFilterSection] = useState('All');

    const departments = ['All', ...new Set(fees.map(f => f.dept))];
    const years = ['All', '1st Year', '2nd Year', '3rd Year'];
    const semesters = ['All', '1st', '2nd', '3rd', '4th', '5th', '6th'];
    const sections = ['All', 'A', 'B'];

    const toggleStatus = (id) => {
        const updated = fees.map(f =>
            f.id === id ? { ...f, status: f.status === 'Paid' ? 'Pending' : 'Paid' } : f
        );
        setFees(updated);
        localStorage.setItem('cms_fees', JSON.stringify(updated));
    };

    const filtered = useMemo(() => fees.filter(f => {
        const matchSearch = f.studentName.toLowerCase().includes(search.toLowerCase()) ||
            f.usn.toLowerCase().includes(search.toLowerCase());
        const matchStatus = filterStatus === 'All' || f.status === filterStatus;
        const matchDept = filterDept === 'All' || f.dept === filterDept;
        const matchYear = filterYear === 'All' || f.year === filterYear;
        const matchSem = filterSem === 'All' || f.sem === filterSem;
        const matchSection = filterSection === 'All' || f.section === filterSection;
        return matchSearch && matchStatus && matchDept && matchYear && matchSem && matchSection;
    }), [fees, search, filterStatus, filterDept, filterYear, filterSem, filterSection]);

    const stats = useMemo(() => {
        const paid = fees.filter(f => f.status === 'Paid');
        const pending = fees.filter(f => f.status === 'Pending');
        const totalCollected = paid.reduce((s, f) => s + f.amount, 0);
        const totalPending = pending.reduce((s, f) => s + f.amount, 0);
        return { paid: paid.length, pending: pending.length, totalCollected, totalPending, total: fees.length };
    }, [fees]);

    return (
        <div style={{ width: '100%' }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <div style={{ width: '48px', height: '48px', background: '#2563eb', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <DollarSign size={26} color="white" />
                </div>
                <div>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: '900', color: '#0f172a', margin: 0 }}>Fee Management</h1>
                    <p style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600', margin: 0 }}>Academic Year 2025–26</p>
                </div>
            </div>

            {/* Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem', marginBottom: '2rem' }}>
                <SummaryCard
                    icon={Users} label="Total Students" value={stats.total} bg="#eff6ff" iconColor="#2563eb"
                    onClick={() => setFilterStatus('All')}
                    active={filterStatus === 'All'}
                />
                <SummaryCard
                    icon={CheckCircle} label="Paid" value={stats.paid} bg="#d1fae5" iconColor="#10b981" sub={`${currency(stats.totalCollected)} collected`}
                    onClick={() => setFilterStatus('Paid')}
                    active={filterStatus === 'Paid'}
                />
                <SummaryCard
                    icon={Clock} label="Pending" value={stats.pending} bg="#fef3c7" iconColor="#f59e0b" sub={`${currency(stats.totalPending)} outstanding`}
                    onClick={() => setFilterStatus('Pending')}
                    active={filterStatus === 'Pending'}
                />
                <SummaryCard icon={TrendingUp} label="Collection Rate" value={`${Math.round((stats.paid / stats.total) * 100)}%`} bg="#f0fdf4" iconColor="#16a34a" />
            </div>

            {/* Combined Filter Panel */}
            <div style={{
                display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem',
                background: '#f8fafc', padding: '1.5rem', borderRadius: '24px',
                border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)'
            }}>
                {/* Search & Dept Row */}
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    {/* Search */}
                    <div style={{ position: 'relative', flex: 1, minWidth: '220px', maxWidth: '400px' }}>
                        <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                        <input
                            type="text"
                            placeholder="Search by name or USN…"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 2.75rem', borderRadius: '14px', border: '1px solid #e2e8f0', background: 'white', fontSize: '0.9rem', fontWeight: '600', outline: 'none', transition: 'all 0.2s' }}
                        />
                    </div>

                    {/* Dept filter */}
                    <div style={{ position: 'relative' }}>
                        <select value={filterDept} onChange={e => setFilterDept(e.target.value)}
                            style={{ appearance: 'none', padding: '0.75rem 2.5rem 0.75rem 1.25rem', borderRadius: '14px', border: '1px solid #e2e8f0', background: 'white', fontSize: '0.9rem', fontWeight: '700', color: '#0f172a', outline: 'none', cursor: 'pointer' }}>
                            {departments.map(d => <option key={d}>{d}</option>)}
                        </select>
                        <ChevronDown size={14} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', pointerEvents: 'none' }} />
                    </div>
                </div>

                <div style={{ height: '1px', background: '#e2e8f0', margin: '0.25rem 0' }} />

                {/* Status Selection (The "Direct Option") */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: '900', color: '#64748b', textTransform: 'uppercase', width: '90px', letterSpacing: '0.1em' }}>View Status:</span>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {['All', 'Paid', 'Pending'].map(s => (
                            <button
                                key={s}
                                onClick={() => setFilterStatus(s)}
                                style={{
                                    padding: '0.5rem 1.25rem', borderRadius: '12px', fontSize: '0.85rem', fontWeight: '800', border: '1.5px solid',
                                    cursor: 'pointer', transition: 'all 0.2s',
                                    background: filterStatus === s ? (s === 'Paid' ? '#10b981' : s === 'Pending' ? '#f59e0b' : '#2563eb') : 'white',
                                    color: filterStatus === s ? 'white' : '#64748b',
                                    borderColor: filterStatus === s ? 'transparent' : '#e2e8f0',
                                    boxShadow: filterStatus === s ? '0 4px 12px rgba(0,0,0,0.1)' : 'none'
                                }}
                            >
                                {s} {s === 'All' ? 'Students' : 'Fees'}
                            </button>
                        ))}
                    </div>
                </div>

                <div style={{ height: '1px', background: '#e2e8f0', margin: '0.1rem 0', opacity: 0.5 }} />

                {/* Year Selection */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: '900', color: '#64748b', textTransform: 'uppercase', width: '90px', letterSpacing: '0.1em' }}>Select Year:</span>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {years.map(y => (
                            <button
                                key={y}
                                onClick={() => setFilterYear(y)}
                                style={{
                                    padding: '0.5rem 1.25rem', borderRadius: '12px', fontSize: '0.825rem', fontWeight: '700', border: '1px solid',
                                    cursor: 'pointer', transition: 'all 0.2s',
                                    background: filterYear === y ? '#2563eb' : 'white',
                                    color: filterYear === y ? 'white' : '#64748b',
                                    borderColor: filterYear === y ? '#2563eb' : '#e2e8f0'
                                }}
                            >
                                {y}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Semester Selection */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: '900', color: '#64748b', textTransform: 'uppercase', width: '90px', letterSpacing: '0.1em' }}>Semester:</span>
                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                        {semesters.map(s => (
                            <button
                                key={s}
                                onClick={() => setFilterSem(s)}
                                style={{
                                    padding: '0.45rem 1rem', borderRadius: '10px', fontSize: '0.8rem', fontWeight: '700', border: '1px solid',
                                    cursor: 'pointer', transition: 'all 0.2s',
                                    background: filterSem === s ? '#6366f1' : 'white',
                                    color: filterSem === s ? 'white' : '#64748b',
                                    borderColor: filterSem === s ? '#6366f1' : '#e2e8f0'
                                }}
                            >
                                {s === 'All' ? 'All Sems' : `${s} Sem`}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Section Selection */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: '900', color: '#64748b', textTransform: 'uppercase', width: '90px', letterSpacing: '0.1em' }}>Section:</span>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {sections.map(s => (
                            <button
                                key={s}
                                onClick={() => setFilterSection(s)}
                                style={{
                                    padding: '0.45rem 1.25rem', borderRadius: '10px', fontSize: '0.8rem', fontWeight: '800', border: '1px solid',
                                    cursor: 'pointer', transition: 'all 0.2s',
                                    background: filterSection === s ? '#f43f5e' : 'white',
                                    color: filterSection === s ? 'white' : '#64748b',
                                    borderColor: filterSection === s ? '#f43f5e' : '#e2e8f0'
                                }}
                            >
                                {s === 'All' ? 'All Sections' : `Section ${s}`}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>

                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: '700' }}>
                        Showing {filtered.length} of {fees.length} records
                    </span>

                    {/* Smart Download Button — downloads whatever is currently filtered */}
                    {(() => {
                        const isPaid = filterStatus === 'Paid';
                        const isPending = filterStatus === 'Pending';
                        const btnBg = isPaid ? 'linear-gradient(135deg,#10b981,#059669)'
                            : isPending ? 'linear-gradient(135deg,#f59e0b,#d97706)'
                                : 'linear-gradient(135deg,#6366f1,#4f46e5)';
                        const btnShadow = isPaid ? 'rgba(16,185,129,0.25)'
                            : isPending ? 'rgba(245,158,11,0.25)'
                                : 'rgba(99,102,241,0.25)';
                        const label = isPaid ? 'Download Paid List'
                            : isPending ? 'Download Pending List'
                                : 'Download All List';
                        const filename = isPaid ? 'paid_students.csv'
                            : isPending ? 'pending_students.csv'
                                : 'all_students.csv';
                        const hasData = filtered.length > 0;
                        return (
                            <button
                                onClick={() => hasData && downloadCSV(filtered, filename)}
                                disabled={!hasData}
                                title={hasData
                                    ? `Download ${filterStatus === 'All' ? 'all' : filterStatus.toLowerCase()} students list`
                                    : 'No data to download'}
                                style={{
                                    display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                                    padding: '0.6rem 1.25rem', borderRadius: '10px', border: 'none',
                                    fontSize: '0.82rem', fontWeight: '800',
                                    cursor: hasData ? 'pointer' : 'not-allowed',
                                    background: hasData ? btnBg : '#e2e8f0',
                                    color: hasData ? 'white' : '#94a3b8',
                                    boxShadow: hasData ? `0 4px 12px ${btnShadow}` : 'none',
                                    opacity: hasData ? 1 : 0.6,
                                    transition: 'all 0.2s', whiteSpace: 'nowrap'
                                }}
                                onMouseEnter={e => hasData && (e.currentTarget.style.transform = 'translateY(-2px)')}
                                onMouseLeave={e => hasData && (e.currentTarget.style.transform = 'translateY(0)')}
                            >
                                <Download size={15} />
                                {label}
                            </button>
                        );
                    })()}
                </div>
            </div>

            {/* Table */}
            <div style={{ background: 'white', borderRadius: '20px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: '#f8fafc', borderBottom: '1px solid #f1f5f9' }}>
                            {['Student', 'USN', 'Dept', 'Year', 'Sem', 'Amount', 'Due Date', 'Status', ...(!readOnly ? ['Action'] : [])].map(h => (
                                <th key={h} style={{ padding: '1rem 1.25rem', fontSize: '0.7rem', fontWeight: '900', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        <AnimatePresence>
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={9} style={{ padding: '4rem', textAlign: 'center', color: '#94a3b8' }}>
                                        <AlertCircle size={32} style={{ marginBottom: '0.75rem', opacity: 0.4 }} />
                                        <p style={{ fontWeight: '700', fontSize: '0.9rem', marginBottom: '1.5rem' }}>No records match your filters.</p>
                                        <button
                                            onClick={() => {
                                                setSearch('');
                                                setFilterStatus('All');
                                                setFilterDept('All');
                                                setFilterYear('All');
                                                setFilterSem('All');
                                                setFilterSection('All');
                                            }}
                                            style={{
                                                padding: '0.6rem 1.5rem', borderRadius: '12px', border: '1px solid #e2e8f0',
                                                background: 'white', color: '#0f172a', fontWeight: '800', fontSize: '0.82rem',
                                                cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                                            }}
                                            onMouseEnter={e => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.borderColor = '#cbd5e1'; }}
                                            onMouseLeave={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
                                        >
                                            Reset All Filters
                                        </button>
                                    </td>
                                </tr>
                            ) : (
                                filtered.map((f, idx) => (
                                    <motion.tr
                                        key={f.id}
                                        initial={{ opacity: 0, y: 4 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.03 }}
                                        style={{ borderBottom: '1px solid #f8fafc', cursor: 'default' }}
                                        onMouseEnter={e => e.currentTarget.style.background = '#fafbff'}
                                        onMouseLeave={e => e.currentTarget.style.background = 'white'}
                                    >
                                        <td style={{ padding: '1rem 1.25rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                                                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '1rem' }}>
                                                    {f.studentName.charAt(0)}
                                                </div>
                                                <span style={{ fontWeight: '800', color: '#0f172a', fontSize: '0.9rem' }}>{f.studentName}</span>
                                            </div>
                                        </td>
                                        <td style={{ padding: '1rem 1.25rem', color: '#64748b', fontWeight: '700', fontSize: '0.85rem' }}>{f.usn}</td>
                                        <td style={{ padding: '1rem 1.25rem', fontWeight: '700', color: '#1e293b', fontSize: '0.85rem' }}>{f.dept}</td>
                                        <td style={{ padding: '1rem 1.25rem', color: '#64748b', fontWeight: '700', fontSize: '0.85rem' }}>{f.year}</td>
                                        <td style={{ padding: '1rem 1.25rem', color: '#64748b', fontWeight: '700', fontSize: '0.85rem' }}>{f.sem}</td>
                                        <td style={{ padding: '1rem 1.25rem', fontWeight: '900', color: '#0f172a', fontSize: '0.9rem' }}>{currency(f.amount)}</td>
                                        <td style={{ padding: '1rem 1.25rem', color: '#64748b', fontWeight: '700', fontSize: '0.85rem' }}>{f.dueDate}</td>
                                        <td style={{ padding: '1rem 1.25rem' }}><StatusBadge status={f.status} /></td>
                                        {!readOnly && (
                                            <td style={{ padding: '1rem 1.25rem' }}>
                                                <button
                                                    onClick={() => toggleStatus(f.id)}
                                                    style={{
                                                        display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                                                        padding: '0.45rem 1rem', borderRadius: '10px', border: 'none',
                                                        fontSize: '0.78rem', fontWeight: '800', cursor: 'pointer',
                                                        background: f.status === 'Paid' ? '#fef3c7' : '#d1fae5',
                                                        color: f.status === 'Paid' ? '#92400e' : '#065f46',
                                                        transition: 'all 0.2s'
                                                    }}
                                                >
                                                    <RefreshCw size={12} />
                                                    {f.status === 'Paid' ? 'Mark Unpaid' : 'Mark Paid'}
                                                </button>
                                            </td>
                                        )}
                                    </motion.tr>
                                ))
                            )}
                        </AnimatePresence>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// ─── Student View ─────────────────────────────────────────────────────────────
const StudentFeeView = ({ user, fees }) => {
    const myFees = fees.filter(f =>
        f.studentName.toLowerCase() === (user?.name || '').toLowerCase()
    );

    const totalPaid = myFees.filter(f => f.status === 'Paid').reduce((s, f) => s + f.amount, 0);
    const totalPending = myFees.filter(f => f.status === 'Pending').reduce((s, f) => s + f.amount, 0);

    return (
        <div style={{ maxWidth: '700px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <div style={{ width: '48px', height: '48px', background: '#2563eb', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <DollarSign size={26} color="white" />
                </div>
                <div>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: '900', color: '#0f172a', margin: 0 }}>My Fee Summary</h1>
                    <p style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600', margin: 0 }}>Academic Year 2025–26</p>
                </div>
            </div>

            {/* Mini summary */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                <SummaryCard icon={CheckCircle} label="Total Paid" value={currency(totalPaid)} bg="#d1fae5" iconColor="#10b981" />
                <SummaryCard icon={Clock} label="Total Pending" value={currency(totalPending)} bg="#fef3c7" iconColor="#f59e0b" />
            </div>

            {myFees.length === 0 ? (
                <div style={{ background: 'white', borderRadius: '20px', border: '1px solid #e2e8f0', padding: '4rem', textAlign: 'center', color: '#94a3b8' }}>
                    <AlertCircle size={36} style={{ marginBottom: '1rem', opacity: 0.4 }} />
                    <p style={{ fontWeight: '700' }}>No fee records found for your account.</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {myFees.map(f => (
                        <motion.div
                            key={f.id}
                            whileHover={{ y: -2 }}
                            style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                        >
                            <div>
                                <div style={{ fontWeight: '800', color: '#0f172a', fontSize: '1rem' }}>Semester {f.sem} Fees</div>
                                <div style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: '600', marginTop: '0.2rem' }}>Due: {f.dueDate}</div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ fontWeight: '900', color: '#0f172a', fontSize: '1.2rem' }}>{currency(f.amount)}</div>
                                    <div style={{ marginTop: '0.35rem' }}><StatusBadge status={f.status} /></div>
                                </div>
                                {f.status === 'Paid' && (
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.97 }}
                                        onClick={() => printReceipt(f, user?.name)}
                                        title="Download Receipt"
                                        style={{
                                            display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                                            padding: '0.5rem 1rem', borderRadius: '10px', border: 'none',
                                            fontSize: '0.78rem', fontWeight: '800', cursor: 'pointer',
                                            background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                                            color: 'white', boxShadow: '0 4px 12px rgba(37,99,235,0.25)',
                                            transition: 'all 0.2s'
                                        }}
                                    >
                                        <Printer size={13} />
                                        Receipt
                                    </motion.button>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

// ─── Root ─────────────────────────────────────────────────────────────────────
const FeeManager = ({ user, role }) => {
    const [fees, setFees] = useState(() => {
        const saved = localStorage.getItem('cms_fees');
        return saved ? JSON.parse(saved) : DEFAULT_FEES;
    });

    if (role === 'student') {
        return <StudentFeeView user={user} fees={fees} />;
    }

    if (role === 'hod') {
        return <AdminFeeView fees={fees} setFees={setFees} readOnly={true} />;
    }

    return <AdminFeeView fees={fees} setFees={setFees} />;
};

export default FeeManager;
