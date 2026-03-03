export const getAllDepartments = () => ['CSE', 'Mechanical', 'Civil', 'EEE', 'Metallurgy'];

export const getAllowedDepartments = (user, role) => {
    const all = getAllDepartments();

    if (role === 'student' && user) {
        // Simple mapping for demo
        const students = [
            { name: 'Sai Shankar', dept: 'CSE' },
            { name: 'Alice Smith', dept: 'CSE' },
            { name: 'Sarah Miller', dept: 'CSE' },
            { name: 'John Doe', dept: 'Mechanical' },
            { name: 'David Jones', dept: 'Mechanical' },
            { name: 'Bob Wilson', dept: 'Civil' },
            { name: 'Emma Davis', dept: 'EEE' },
            { name: 'Michael Chen', dept: 'Metallurgy' }
        ];
        const student = students.find(s => s.name === user.name || s.reg === user.id);
        return student ? [student.dept] : [];
    }

    if (role === 'hod' && user) {
        if (user.name?.toLowerCase() === 'jaffer') return ['CSE'];
        if (user.name?.toLowerCase() === 'robert') return ['Mechanical'];
    }

    return all;
};
