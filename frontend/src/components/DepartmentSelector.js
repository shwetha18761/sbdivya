import React from 'react';
import { Filter } from 'lucide-react';

const DepartmentSelector = ({ departments, selectedDept, setSelectedDept }) => {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontWeight: '600', fontSize: '0.875rem' }}>
                <Filter size={16} />
                Filter by Dept:
            </div>
            <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                style={{
                    padding: '0.75rem 1.5rem',
                    borderRadius: '16px',
                    border: '1px solid var(--border)',
                    background: 'white',
                    color: 'var(--text-main)',
                    fontWeight: '600',
                    cursor: 'pointer',
                    outline: 'none',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                }}
            >
                <option value="None">Select Department</option>
                {departments.map(dept => (
                    <option key={dept} value={dept}>{dept} Department</option>
                ))}
            </select>
        </div>
    );
};

export default DepartmentSelector;
