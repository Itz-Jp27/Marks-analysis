/* =========================================================
   Configurable Evaluation Settings & Rich Demo Dataset
   ========================================================= */

window.CIE_CONFIG = {
    ia1Max: 30,
    ia2Max: 30,
    ia3Max: 30,
    assignmentMax: 10,
    iaWeightage: 0.9,
    assignmentWeightage: 0.1,
    weakThreshold: 50,
    attendanceThreshold: 75
};

window.CIE_DEMO_DATA = {
    subjects: [
        { id: "SUB-1", code: "24CS301", name: "OOP with Java", semester: 3, teacherId: "TCH-1" },
        { id: "SUB-2", code: "24CS302", name: "Data Structures", semester: 3, teacherId: "TCH-1" },
        { id: "SUB-3", code: "24CS303", name: "Computer Organization", semester: 3, teacherId: "TCH-2" },
        { id: "SUB-4", code: "24CS304", name: "Discrete Mathematics", semester: 3, teacherId: "TCH-2" },
        { id: "SUB-5", code: "24CS305", name: "Operating Systems", semester: 3, teacherId: "TCH-3" },
        { id: "SUB-6", code: "24CS501", name: "Database Systems", semester: 5, teacherId: "TCH-4" },
        { id: "SUB-7", code: "24CS502", name: "Computer Networks", semester: 5, teacherId: "TCH-5" }
    ],

    teachers: [
        { id: "TCH-1", name: "Dr. Meenakshi Rao", department: "CSE", email: "meenakshi.rao@campus.edu" },
        { id: "TCH-2", name: "Prof. Karthik Bhat", department: "CSE", email: "karthik.bhat@campus.edu" },
        { id: "TCH-3", name: "Prof. Sneha Iyer", department: "ISE", email: "sneha.iyer@campus.edu" },
        { id: "TCH-4", name: "Dr. Arvind Menon", department: "CSE", email: "arvind.menon@campus.edu" },
        { id: "TCH-5", name: "Prof. Priya Nair", department: "AIML", email: "priya.nair@campus.edu" }
    ],

    students: [
        { id: "STU-1",  usn: "24CS418", name: "Aarav Kulkarni",   semester: 3, section: "A" },
        { id: "STU-2",  usn: "24CS702", name: "Diya Shetty",      semester: 3, section: "A" },
        { id: "STU-3",  usn: "24CS195", name: "Rohan Deshmukh",   semester: 3, section: "A" },
        { id: "STU-4",  usn: "24CS634", name: "Ananya Nair",      semester: 3, section: "A" },
        { id: "STU-5",  usn: "24IS314", name: "Vikram Hegde",     semester: 3, section: "B" },
        { id: "STU-6",  usn: "24IS829", name: "Sneha Patil",      semester: 3, section: "B" },
        { id: "STU-7",  usn: "24AI541", name: "Aditya Verma",     semester: 3, section: "B" },
        { id: "STU-8",  usn: "24EC207", name: "Pooja Gowda",      semester: 3, section: "B" },
        { id: "STU-9",  usn: "24CS912", name: "Nikhil Joshi",     semester: 3, section: "C" },
        { id: "STU-10", usn: "24IS476", name: "Kavya Menon",      semester: 3, section: "C" },
        { id: "STU-11", usn: "23CS118", name: "Siddharth Rao",    semester: 5, section: "A" },
        { id: "STU-12", usn: "23CS583", name: "Meera Krishnan",   semester: 5, section: "A" },
        { id: "STU-13", usn: "23IS740", name: "Pranav Kamath",    semester: 5, section: "B" },
        { id: "STU-14", usn: "23AI362", name: "Ishita Sharma",    semester: 5, section: "B" },
        { id: "STU-15", usn: "23CS894", name: "Tanvi Deshpande",  semester: 5, section: "C" }
    ],

    records: [
        // STU-1 (Default 'student' demo account)
        { studentId: "STU-1", subjectId: "SUB-1", ia1: 24, ia2: 26, ia3: 27, assignment: 9, attendance: 92 },
        { studentId: "STU-1", subjectId: "SUB-2", ia1: 20, ia2: 22, ia3: 24, assignment: 8, attendance: 88 },
        { studentId: "STU-1", subjectId: "SUB-3", ia1: 11, ia2: 13, ia3: 14, assignment: 5, attendance: 71 },
        { studentId: "STU-1", subjectId: "SUB-4", ia1: 18, ia2: 20, ia3: 21, assignment: 7, attendance: 85 },
        { studentId: "STU-1", subjectId: "SUB-5", ia1: 25, ia2: 26, ia3: 28, assignment: 9, attendance: 94 },

        // STU-2
        { studentId: "STU-2", subjectId: "SUB-1", ia1: 28, ia2: 29, ia3: 29, assignment: 10, attendance: 96 },
        { studentId: "STU-2", subjectId: "SUB-2", ia1: 26, ia2: 27, ia3: 28, assignment: 9, attendance: 95 },
        { studentId: "STU-2", subjectId: "SUB-3", ia1: 24, ia2: 25, ia3: 27, assignment: 9, attendance: 92 },
        { studentId: "STU-2", subjectId: "SUB-4", ia1: 27, ia2: 26, ia3: 28, assignment: 10, attendance: 94 },
        { studentId: "STU-2", subjectId: "SUB-5", ia1: 25, ia2: 27, ia3: 28, assignment: 9, attendance: 93 },

        // STU-3
        { studentId: "STU-3", subjectId: "SUB-1", ia1: 14, ia2: 16, ia3: 15, assignment: 6, attendance: 76 },
        { studentId: "STU-3", subjectId: "SUB-2", ia1: 12, ia2: 11, ia3: 13, assignment: 5, attendance: 71 },
        { studentId: "STU-3", subjectId: "SUB-3", ia1: 10, ia2: 12, ia3: 14, assignment: 4, attendance: 68 },
        { studentId: "STU-3", subjectId: "SUB-4", ia1: 16, ia2: 17, ia3: 18, assignment: 7, attendance: 79 },
        { studentId: "STU-3", subjectId: "SUB-5", ia1: 18, ia2: 19, ia3: 20, assignment: 7, attendance: 82 },

        // STU-4
        { studentId: "STU-4", subjectId: "SUB-1", ia1: 21, ia2: 22, ia3: 24, assignment: 8, attendance: 89 },
        { studentId: "STU-4", subjectId: "SUB-2", ia1: 19, ia2: 21, ia3: 22, assignment: 8, attendance: 86 },
        { studentId: "STU-4", subjectId: "SUB-3", ia1: 18, ia2: 19, ia3: 20, assignment: 7, attendance: 84 },
        { studentId: "STU-4", subjectId: "SUB-4", ia1: 22, ia2: 23, ia3: 24, assignment: 9, attendance: 90 },
        { studentId: "STU-4", subjectId: "SUB-5", ia1: 20, ia2: 21, ia3: 23, assignment: 8, attendance: 87 },

        // STU-5
        { studentId: "STU-5", subjectId: "SUB-1", ia1: 23, ia2: 24, ia3: 25, assignment: 8, attendance: 90 },
        { studentId: "STU-5", subjectId: "SUB-2", ia1: 22, ia2: 20, ia3: 21, assignment: 8, attendance: 85 },
        { studentId: "STU-5", subjectId: "SUB-3", ia1: 19, ia2: 20, ia3: 22, assignment: 7, attendance: 83 },
        { studentId: "STU-5", subjectId: "SUB-4", ia1: 12, ia2: 13, ia3: 14, assignment: 5, attendance: 74 },
        { studentId: "STU-5", subjectId: "SUB-5", ia1: 21, ia2: 23, ia3: 24, assignment: 8, attendance: 88 },

        // STU-6
        { studentId: "STU-6", subjectId: "SUB-1", ia1: 27, ia2: 26, ia3: 28, assignment: 9, attendance: 94 },
        { studentId: "STU-6", subjectId: "SUB-2", ia1: 25, ia2: 26, ia3: 27, assignment: 9, attendance: 92 },
        { studentId: "STU-6", subjectId: "SUB-3", ia1: 22, ia2: 24, ia3: 25, assignment: 8, attendance: 91 },
        { studentId: "STU-6", subjectId: "SUB-4", ia1: 24, ia2: 25, ia3: 26, assignment: 9, attendance: 93 },
        { studentId: "STU-6", subjectId: "SUB-5", ia1: 26, ia2: 27, ia3: 28, assignment: 10, attendance: 96 },

        // STU-7
        { studentId: "STU-7", subjectId: "SUB-1", ia1: 17, ia2: 18, ia3: 19, assignment: 7, attendance: 81 },
        { studentId: "STU-7", subjectId: "SUB-2", ia1: 15, ia2: 16, ia3: 18, assignment: 6, attendance: 78 },
        { studentId: "STU-7", subjectId: "SUB-3", ia1: 14, ia2: 15, ia3: 16, assignment: 6, attendance: 77 },
        { studentId: "STU-7", subjectId: "SUB-4", ia1: 16, ia2: 18, ia3: 19, assignment: 7, attendance: 80 },
        { studentId: "STU-7", subjectId: "SUB-5", ia1: 18, ia2: 20, ia3: 21, assignment: 7, attendance: 83 },

        // STU-8
        { studentId: "STU-8", subjectId: "SUB-1", ia1: 22, ia2: 23, ia3: 25, assignment: 8, attendance: 89 },
        { studentId: "STU-8", subjectId: "SUB-2", ia1: 21, ia2: 22, ia3: 23, assignment: 8, attendance: 88 },
        { studentId: "STU-8", subjectId: "SUB-3", ia1: 20, ia2: 21, ia3: 22, assignment: 8, attendance: 86 },
        { studentId: "STU-8", subjectId: "SUB-4", ia1: 19, ia2: 20, ia3: 22, assignment: 7, attendance: 84 },
        { studentId: "STU-8", subjectId: "SUB-5", ia1: 23, ia2: 24, ia3: 25, assignment: 9, attendance: 91 },

        // STU-9
        { studentId: "STU-9", subjectId: "SUB-1", ia1: 11, ia2: 12, ia3: 14, assignment: 5, attendance: 72 },
        { studentId: "STU-9", subjectId: "SUB-2", ia1: 13, ia2: 14, ia3: 15, assignment: 6, attendance: 74 },
        { studentId: "STU-9", subjectId: "SUB-3", ia1: 16, ia2: 17, ia3: 18, assignment: 7, attendance: 79 },
        { studentId: "STU-9", subjectId: "SUB-4", ia1: 15, ia2: 16, ia3: 17, assignment: 6, attendance: 78 },
        { studentId: "STU-9", subjectId: "SUB-5", ia1: 17, ia2: 19, ia3: 20, assignment: 7, attendance: 82 },

        // STU-10
        { studentId: "STU-10", subjectId: "SUB-1", ia1: 25, ia2: 26, ia3: 27, assignment: 9, attendance: 93 },
        { studentId: "STU-10", subjectId: "SUB-2", ia1: 24, ia2: 25, ia3: 26, assignment: 9, attendance: 91 },
        { studentId: "STU-10", subjectId: "SUB-3", ia1: 21, ia2: 22, ia3: 24, assignment: 8, attendance: 89 },
        { studentId: "STU-10", subjectId: "SUB-4", ia1: 23, ia2: 24, ia3: 25, assignment: 9, attendance: 92 },
        { studentId: "STU-10", subjectId: "SUB-5", ia1: 26, ia2: 27, ia3: 28, assignment: 9, attendance: 95 },

        // STU-11 (Sem 5)
        { studentId: "STU-11", subjectId: "SUB-6", ia1: 24, ia2: 25, ia3: 26, assignment: 9, attendance: 91 },
        { studentId: "STU-11", subjectId: "SUB-7", ia1: 22, ia2: 23, ia3: 25, assignment: 8, attendance: 88 },

        // STU-12 (Sem 5)
        { studentId: "STU-12", subjectId: "SUB-6", ia1: 27, ia2: 28, ia3: 29, assignment: 10, attendance: 96 },
        { studentId: "STU-12", subjectId: "SUB-7", ia1: 26, ia2: 27, ia3: 28, assignment: 9, attendance: 94 },

        // STU-13 (Sem 5)
        { studentId: "STU-13", subjectId: "SUB-6", ia1: 12, ia2: 14, ia3: 13, assignment: 5, attendance: 70 },
        { studentId: "STU-13", subjectId: "SUB-7", ia1: 17, ia2: 18, ia3: 19, assignment: 7, attendance: 80 },

        // STU-14 (Sem 5)
        { studentId: "STU-14", subjectId: "SUB-6", ia1: 21, ia2: 22, ia3: 23, assignment: 8, attendance: 87 },
        { studentId: "STU-14", subjectId: "SUB-7", ia1: 20, ia2: 21, ia3: 22, assignment: 8, attendance: 86 },

        // STU-15 (Sem 5)
        { studentId: "STU-15", subjectId: "SUB-6", ia1: 19, ia2: 20, ia3: 21, assignment: 8, attendance: 84 },
        { studentId: "STU-15", subjectId: "SUB-7", ia1: 13, ia2: 14, ia3: 14, assignment: 5, attendance: 73 }
    ]
};
