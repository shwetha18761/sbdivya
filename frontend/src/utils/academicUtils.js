const staticSubjects = [
    "Engineering Mathematics-II",
    "Essential English Communication",
    "Computer Aided Engineering Graphics",
    "Thinking Programming with Python",
    "Indian Constitution",
    "Data Structures with Python",
    "Operating System and Administration",
    "OOP and Design with Java",
    "Software Engineering"
];

export const getLiveSubjects = () => {
    const saved = localStorage.getItem('cms_subjects');
    if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed.map(s => s.name);
        }
    }
    return staticSubjects;
};

// For backward compatibility while transition is in progress
export const subjects = staticSubjects;

export const calculateLiveAttendance = (usn) => {
    const saved = localStorage.getItem('college_attendance');
    if (!saved) return '0%';

    const attendanceData = JSON.parse(saved);
    const studentRecords = attendanceData.filter(r => r.usn === usn);

    if (studentRecords.length === 0) return '0%';

    let totalClasses = 0;
    let attendedClasses = 0;

    studentRecords.forEach(record => {
        totalClasses += record.totalClasses;
        attendedClasses += record.attendedClasses;
    });

    if (totalClasses === 0) return '0%';
    return `${Math.round((attendedClasses / totalClasses) * 100)}%`;
};

export const calculateCIEPercentage = (marks) => {
    if (!marks) return 0;
    const liveSubjects = getLiveSubjects();
    let total = 0;
    let count = 0;
    liveSubjects.forEach(sub => {
        const val = parseFloat(marks[sub]);
        if (!isNaN(val)) {
            total += val;
            count++;
        }
    });
    return liveSubjects.length === 0 ? 0 : (total / (liveSubjects.length * 100)) * 100;
};

export const calculateLiveIA = (studentId) => {
    const saved = localStorage.getItem('college_batch_marks');
    if (!saved) return 'N/A';

    const marksData = JSON.parse(saved);
    const cies = ['CIE-1', 'CIE-2', 'CIE-3', 'CIE-4'];
    const liveSubjects = getLiveSubjects();

    let totalObtained = 0;

    // We iterate through all stored keys and check for the student's marks
    Object.keys(marksData).forEach(key => {
        const contextMarks = marksData[key][studentId];
        if (contextMarks) {
            liveSubjects.forEach(sub => {
                const val = parseFloat(contextMarks[sub]);
                if (!isNaN(val)) {
                    totalObtained += val;
                }
            });
        }
    });

    let totalPossible = liveSubjects.length * 100 * cies.length;
    if (totalObtained === 0) return '0%';

    return `${((totalObtained / totalPossible) * 100).toFixed(1)}%`;
};
