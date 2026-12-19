/* =========================================================
   Admin Dashboard Controller (Full Editable Control)
   ========================================================= */

let adminSession = null;

document.addEventListener("DOMContentLoaded", () => {
    adminSession = window.CIEAuth.requireRole(["admin"], "../");
    if (!adminSession) return;
    document.getElementById("userBadge").textContent = adminSession.displayName;
    refreshAdminDashboard();
});

window.onThemeChanged = function () {
    if (adminSession) renderAdminCharts();
};

function switchTab(tabName) {
    document.querySelectorAll(".tab-section").forEach(s => s.classList.remove("active"));
    document.querySelectorAll(".sidebar-nav .nav-item").forEach(b => b.classList.remove("active"));
    document.getElementById("tab-" + tabName).classList.add("active");
    const activeBtn = document.querySelector(`.sidebar-nav .nav-item[data-tab="${tabName}"]`);
    if (activeBtn) activeBtn.classList.add("active");

    const titles = {
        overview: "Admin Overview",
        attendance: "Attendance Management",
        marks: "IA Marks & Assignments",
        students: "Student Management",
        teachers: "Teacher Management",
        subjects: "Subject Management"
    };
    document.getElementById("adminPageTitle").textContent = titles[tabName] || "Admin Dashboard";
    document.getElementById("sidebar").classList.remove("open");
}

function refreshAdminDashboard() {
    populateAdminSubjectFilters();
    renderAdminKPIs();
    renderAdminCharts();
    renderImprovementTable();
    renderAdminAttendanceTable();
    renderAdminMarksTable();
    renderStudentsTable();
    renderTeachersTable();
    renderSubjectsTable();
}

function populateAdminSubjectFilters() {
    const db = window.CIEStorage.getDB();
    const options = `<option value="All">All Subjects</option>` + db.subjects.map(s =>
        `<option value="${s.id}">${escapeHtml(s.code)} — ${escapeHtml(s.name)}</option>`
    ).join("");

    const attSel = document.getElementById("adminAttSubjectFilter");
    const marksSel = document.getElementById("adminMarksSubjectFilter");
    const prevAtt = attSel.value || "All";
    const prevMarks = marksSel.value || "All";
    attSel.innerHTML = options;
    marksSel.innerHTML = options;
    attSel.value = prevAtt;
    marksSel.value = prevMarks;
}

function renderAdminKPIs() {
    const db = window.CIEStorage.getDB();
    document.getElementById("kpiStudents").textContent = db.students.length;
    document.getElementById("kpiTeachers").textContent = db.teachers.length;
    document.getElementById("kpiSubjects").textContent = db.subjects.length;

    let sumPerf = 0, sumAtt = 0, count = 0;
    db.students.forEach(s => {
        const sum = window.CIEStorage.getStudentSummary(s.id);
        if (sum.subjectDetails.length > 0) {
            sumPerf += sum.overallAverage;
            sumAtt += sum.attendancePercentage;
            count++;
        }
    });

    document.getElementById("kpiAvgPerf").textContent = (count ? (sumPerf / count).toFixed(1) : "0.0") + "%";
    document.getElementById("kpiAttendance").textContent = (count ? (sumAtt / count).toFixed(1) : "0.0") + "%";
}

function renderAdminCharts() {
    const db = window.CIEStorage.getDB();
    const colors = window.getChartThemeColors();

    const subjLabels = db.subjects.map(s => s.name);
    const subjAverages = db.subjects.map(s => {
        const recs = db.records.filter(r => r.subjectId === s.id);
        if (!recs.length) return 0;
        const total = recs.reduce((acc, r) => acc + window.CIEStorage.calculateSubjectAverage(r), 0);
        return Number((total / recs.length).toFixed(1));
    });

    window.CIEAnalytics.renderChart("adminSubjectChart", {
        type: "bar",
        data: {
            labels: subjLabels,
            datasets: [{ label: "Subject Avg (%)", data: subjAverages, backgroundColor: colors.navy, borderRadius: 6 }]
        },
        options: window.CIEAnalytics.baseOptions(100)
    });

    const stuLabels = db.students.map(s => s.name.split(" ")[0]);
    const stuAtt = db.students.map(s => window.CIEStorage.getStudentSummary(s.id).attendancePercentage);

    window.CIEAnalytics.renderChart("adminAttendanceChart", {
        type: "bar",
        data: {
            labels: stuLabels,
            datasets: [{ label: "Attendance (%)", data: stuAtt, backgroundColor: colors.emerald, borderRadius: 6 }]
        },
        options: window.CIEAnalytics.baseOptions(100)
    });
}

function renderImprovementTable() {
    const db = window.CIEStorage.getDB();
    const tbody = document.getElementById("improvementTableBody");
    const rows = [];

    db.students.forEach(s => {
        const sum = window.CIEStorage.getStudentSummary(s.id);
        if (sum.weakSubjects.length > 0) {
            const tags = sum.weakSubjects.map(w =>
                `<span class="badge badge-warning" style="margin-right:4px;">${escapeHtml(w.subjectName)} (${w.currentAverage}%)</span>`
            ).join("");
            rows.push(`
                <tr>
                    <td><strong>${escapeHtml(s.usn)}</strong></td>
                    <td>${escapeHtml(s.name)}</td>
                    <td>Sem ${s.semester} • ${escapeHtml(s.section)}</td>
                    <td>${sum.overallAverage}%</td>
                    <td>${tags}</td>
                </tr>
            `);
        }
    });

    tbody.innerHTML = rows.length
        ? rows.join("")
        : `<tr><td colspan="5">All students are currently above the ${window.CIE_CONFIG.weakThreshold}% threshold.</td></tr>`;
}

// ==================== ADMIN ATTENDANCE EDITING ====================

function renderAdminAttendanceTable() {
    const db = window.CIEStorage.getDB();
    const subFilter = document.getElementById("adminAttSubjectFilter").value;
    const search = (document.getElementById("adminAttSearch").value || "").trim().toLowerCase();

    const rows = [];
    db.records.forEach(rec => {
        const stu = db.students.find(s => s.id === rec.studentId);
        const sub = db.subjects.find(s => s.id === rec.subjectId);
        if (!stu || !sub) return;
        if (subFilter !== "All" && sub.id !== subFilter) return;
        if (search && !stu.name.toLowerCase().includes(search) && !stu.usn.toLowerCase().includes(search)) return;

        const key = `${stu.id}_${sub.id}`;
        const isLow = Number(rec.attendance) < window.CIE_CONFIG.attendanceThreshold;
        rows.push(`
            <tr>
                <td><strong>${escapeHtml(stu.usn)}</strong></td>
                <td>${escapeHtml(stu.name)}</td>
                <td>${escapeHtml(sub.name)}</td>
                <td><input type="number" class="table-input" id="adm-att-${key}" value="${rec.attendance}" min="0" max="100"></td>
                <td>${isLow ? `<span class="badge badge-warning">Below 75%</span>` : `<span class="badge badge-success">Eligible</span>`}</td>
                <td><button class="btn btn-accent btn-sm" onclick="saveAdminAttendance('${stu.id}', '${sub.id}')">Save</button></td>
            </tr>
        `);
    });

    document.getElementById("adminAttendanceBody").innerHTML = rows.length
        ? rows.join("")
        : `<tr><td colspan="6">No attendance records matched.</td></tr>`;
}

function saveAdminAttendance(studentId, subjectId) {
    const val = Number(document.getElementById(`adm-att-${studentId}_${subjectId}`).value);
    if (isNaN(val) || val < 0 || val > 100) {
        window.CIEStorage.showToast("Attendance must be between 0 and 100.", true);
        return;
    }
    const db = window.CIEStorage.getDB();
    const rec = db.records.find(r => r.studentId === studentId && r.subjectId === subjectId);
    if (rec) {
        rec.attendance = val;
        window.CIEStorage.saveDB(db);
        window.CIEStorage.showToast("Attendance updated by Admin.");
        refreshAdminDashboard();
    }
}

// ==================== ADMIN MARKS & ASSIGNMENTS EDITING ====================

function renderAdminMarksTable() {
    const db = window.CIEStorage.getDB();
    const subFilter = document.getElementById("adminMarksSubjectFilter").value;
    const search = (document.getElementById("adminMarksSearch").value || "").trim().toLowerCase();

    const rows = [];
    db.records.forEach(rec => {
        const stu = db.students.find(s => s.id === rec.studentId);
        const sub = db.subjects.find(s => s.id === rec.subjectId);
        if (!stu || !sub) return;
        if (subFilter !== "All" && sub.id !== subFilter) return;
        if (search && !stu.name.toLowerCase().includes(search) && !stu.usn.toLowerCase().includes(search)) return;

        const key = `${stu.id}_${sub.id}`;
        const avg = window.CIEStorage.calculateSubjectAverage(rec).toFixed(1);
        rows.push(`
            <tr>
                <td><strong>${escapeHtml(stu.usn)}</strong></td>
                <td>${escapeHtml(stu.name)}</td>
                <td>${escapeHtml(sub.name)}</td>
                <td><input type="number" class="table-input" id="adm-ia1-${key}" value="${rec.ia1}" min="0" max="30"></td>
                <td><input type="number" class="table-input" id="adm-ia2-${key}" value="${rec.ia2}" min="0" max="30"></td>
                <td><input type="number" class="table-input" id="adm-ia3-${key}" value="${rec.ia3}" min="0" max="30"></td>
                <td><input type="number" class="table-input" id="adm-asg-${key}" value="${rec.assignment}" min="0" max="10"></td>
                <td><strong>${avg}%</strong></td>
                <td>
                    <button class="btn btn-accent btn-sm" onclick="saveAdminMarks('${stu.id}', '${sub.id}')">Save</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteAdminRecord('${stu.id}', '${sub.id}')">Delete</button>
                </td>
            </tr>
        `);
    });

    document.getElementById("adminMarksBody").innerHTML = rows.length
        ? rows.join("")
        : `<tr><td colspan="9">No marks records matched.</td></tr>`;
}

function saveAdminMarks(studentId, subjectId) {
    const key = `${studentId}_${subjectId}`;
    const ia1 = Number(document.getElementById(`adm-ia1-${key}`).value);
    const ia2 = Number(document.getElementById(`adm-ia2-${key}`).value);
    const ia3 = Number(document.getElementById(`adm-ia3-${key}`).value);
    const assign = Number(document.getElementById(`adm-asg-${key}`).value);

    if ([ia1, ia2, ia3].some(v => isNaN(v) || v < 0 || v > 30)) {
        window.CIEStorage.showToast("IA marks must be between 0 and 30.", true);
        return;
    }
    if (isNaN(assign) || assign < 0 || assign > 10) {
        window.CIEStorage.showToast("Assignment marks must be between 0 and 10.", true);
        return;
    }

    const db = window.CIEStorage.getDB();
    const rec = db.records.find(r => r.studentId === studentId && r.subjectId === subjectId);
    if (rec) {
        rec.ia1 = ia1;
        rec.ia2 = ia2;
        rec.ia3 = ia3;
        rec.assignment = assign;
        window.CIEStorage.saveDB(db);
        window.CIEStorage.showToast("Marks updated by Admin.");
        refreshAdminDashboard();
    }
}

function deleteAdminRecord(studentId, subjectId) {
    const db = window.CIEStorage.getDB();
    db.records = db.records.filter(r => !(r.studentId === studentId && r.subjectId === subjectId));
    window.CIEStorage.saveDB(db);
    window.CIEStorage.showToast("Record removed.");
    refreshAdminDashboard();
}

function openRecordModal() {
    const db = window.CIEStorage.getDB();
    document.getElementById("recStudent").innerHTML = db.students.map(s =>
        `<option value="${s.id}">${escapeHtml(s.usn)} — ${escapeHtml(s.name)}</option>`
    ).join("");
    document.getElementById("recSubject").innerHTML = db.subjects.map(s =>
        `<option value="${s.id}">${escapeHtml(s.code)} — ${escapeHtml(s.name)}</option>`
    ).join("");
    document.getElementById("recordModal").classList.add("show");
}

document.getElementById("recordForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const studentId = document.getElementById("recStudent").value;
    const subjectId = document.getElementById("recSubject").value;
    const ia1 = Number(document.getElementById("recIa1").value);
    const ia2 = Number(document.getElementById("recIa2").value);
    const ia3 = Number(document.getElementById("recIa3").value);
    const assignment = Number(document.getElementById("recAssign").value);
    const attendance = Number(document.getElementById("recAtt").value);

    const db = window.CIEStorage.getDB();
    let rec = db.records.find(r => r.studentId === studentId && r.subjectId === subjectId);
    if (rec) {
        rec.ia1 = ia1; rec.ia2 = ia2; rec.ia3 = ia3; rec.assignment = assignment; rec.attendance = attendance;
    } else {
        db.records.push({ studentId, subjectId, ia1, ia2, ia3, assignment, attendance });
    }
    window.CIEStorage.saveDB(db);
    closeModal("recordModal");
    window.CIEStorage.showToast("Manual record saved!");
    refreshAdminDashboard();
});

// ==================== STUDENT CRUD ====================

function renderStudentsTable() {
    const db = window.CIEStorage.getDB();
    const search = (document.getElementById("studentSearch").value || "").trim().toLowerCase();
    const semFilter = document.getElementById("studentSemFilter").value;
    const secFilter = document.getElementById("studentSecFilter").value;

    const filtered = db.students.filter(s => {
        const matchSearch = !search || s.name.toLowerCase().includes(search) || s.usn.toLowerCase().includes(search);
        const matchSem = semFilter === "All" || String(s.semester) === semFilter;
        const matchSec = secFilter === "All" || s.section === secFilter;
        return matchSearch && matchSem && matchSec;
    });

    const tbody = document.getElementById("studentsTableBody");
    if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="7">No students matched the filter.</td></tr>`;
        return;
    }

    tbody.innerHTML = filtered.map(s => {
        const sum = window.CIEStorage.getStudentSummary(s.id);
        return `
            <tr>
                <td><strong>${escapeHtml(s.usn)}</strong></td>
                <td>${escapeHtml(s.name)}</td>
                <td>Sem ${s.semester}</td>
                <td>Sec ${escapeHtml(s.section)}</td>
                <td><span class="badge ${sum.overallAverage >= 50 ? "badge-success" : "badge-warning"}">${sum.overallAverage}%</span></td>
                <td>${sum.attendancePercentage}%</td>
                <td>
                    <button class="btn btn-outline btn-sm" onclick="editStudent('${s.id}')">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteStudent('${s.id}')">Delete</button>
                </td>
            </tr>
        `;
    }).join("");
}

function openStudentModal(student = null) {
    document.getElementById("editStudentId").value = student ? student.id : "";
    document.getElementById("stuUsn").value = student ? student.usn : "";
    document.getElementById("stuName").value = student ? student.name : "";
    document.getElementById("stuSem").value = student ? String(student.semester) : "3";
    document.getElementById("stuSec").value = student ? student.section : "A";
    document.getElementById("studentModalTitle").textContent = student ? "Edit Student" : "Add Student";
    document.getElementById("studentModal").classList.add("show");
}

function editStudent(id) {
    const db = window.CIEStorage.getDB();
    const stu = db.students.find(s => s.id === id);
    if (stu) openStudentModal(stu);
}

function deleteStudent(id) {
    const db = window.CIEStorage.getDB();
    db.students = db.students.filter(s => s.id !== id);
    db.records = db.records.filter(r => r.studentId !== id);
    window.CIEStorage.saveDB(db);
    refreshAdminDashboard();
    window.CIEStorage.showToast("Student deleted.");
}

document.getElementById("studentForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const db = window.CIEStorage.getDB();
    const editId = document.getElementById("editStudentId").value;
    const usn = document.getElementById("stuUsn").value.trim().toUpperCase();
    const name = document.getElementById("stuName").value.trim();
    const semester = Number(document.getElementById("stuSem").value);
    const section = document.getElementById("stuSec").value;

    if (editId) {
        const stu = db.students.find(s => s.id === editId);
        if (stu) { stu.usn = usn; stu.name = name; stu.semester = semester; stu.section = section; }
        window.CIEStorage.showToast("Student updated.");
    } else {
        const newId = "STU-" + (Date.now() % 100000);
        db.students.push({ id: newId, usn, name, semester, section });
        db.subjects.filter(sub => sub.semester === semester).forEach(sub => {
            db.records.push({ studentId: newId, subjectId: sub.id, ia1: 0, ia2: 0, ia3: 0, assignment: 0, attendance: 75 });
        });
        window.CIEStorage.showToast("Student added.");
    }

    window.CIEStorage.saveDB(db);
    closeModal("studentModal");
    refreshAdminDashboard();
});

// ==================== TEACHER CRUD ====================

function renderTeachersTable() {
    const db = window.CIEStorage.getDB();
    document.getElementById("teachersTableBody").innerHTML = db.teachers.map(t => {
        const assigned = db.subjects.filter(s => s.teacherId === t.id).map(s => s.name).join(", ") || "None";
        return `
            <tr>
                <td>${escapeHtml(t.id)}</td>
                <td><strong>${escapeHtml(t.name)}</strong></td>
                <td>${escapeHtml(t.department)}</td>
                <td>${escapeHtml(t.email)}</td>
                <td>${escapeHtml(assigned)}</td>
                <td>
                    <button class="btn btn-outline btn-sm" onclick="editTeacher('${t.id}')">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteTeacher('${t.id}')">Delete</button>
                </td>
            </tr>
        `;
    }).join("");
}

function openTeacherModal(teacher = null) {
    document.getElementById("editTeacherId").value = teacher ? teacher.id : "";
    document.getElementById("tchName").value = teacher ? teacher.name : "";
    document.getElementById("tchDept").value = teacher ? teacher.department : "CSE";
    document.getElementById("tchEmail").value = teacher ? teacher.email : "";
    document.getElementById("teacherModalTitle").textContent = teacher ? "Edit Teacher" : "Add Teacher";
    document.getElementById("teacherModal").classList.add("show");
}

function editTeacher(id) {
    const db = window.CIEStorage.getDB();
    const tch = db.teachers.find(t => t.id === id);
    if (tch) openTeacherModal(tch);
}

function deleteTeacher(id) {
    const db = window.CIEStorage.getDB();
    db.teachers = db.teachers.filter(t => t.id !== id);
    db.subjects.forEach(s => { if (s.teacherId === id) s.teacherId = ""; });
    window.CIEStorage.saveDB(db);
    refreshAdminDashboard();
    window.CIEStorage.showToast("Teacher deleted.");
}

document.getElementById("teacherForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const db = window.CIEStorage.getDB();
    const editId = document.getElementById("editTeacherId").value;
    const name = document.getElementById("tchName").value.trim();
    const department = document.getElementById("tchDept").value.trim();
    const email = document.getElementById("tchEmail").value.trim();

    if (editId) {
        const tch = db.teachers.find(t => t.id === editId);
        if (tch) { tch.name = name; tch.department = department; tch.email = email; }
        window.CIEStorage.showToast("Teacher updated.");
    } else {
        db.teachers.push({ id: "TCH-" + (Date.now() % 10000), name, department, email });
        window.CIEStorage.showToast("Teacher added.");
    }

    window.CIEStorage.saveDB(db);
    closeModal("teacherModal");
    refreshAdminDashboard();
});

// ==================== SUBJECT CRUD ====================

function renderSubjectsTable() {
    const db = window.CIEStorage.getDB();
    document.getElementById("subjectsTableBody").innerHTML = db.subjects.map(sub => {
        const tch = db.teachers.find(t => t.id === sub.teacherId);
        const recs = db.records.filter(r => r.subjectId === sub.id);
        const avg = recs.length
            ? (recs.reduce((a, r) => a + window.CIEStorage.calculateSubjectAverage(r), 0) / recs.length).toFixed(1)
            : "0.0";
        return `
            <tr>
                <td><strong>${escapeHtml(sub.code)}</strong></td>
                <td>${escapeHtml(sub.name)}</td>
                <td>Sem ${sub.semester}</td>
                <td>${tch ? escapeHtml(tch.name) : "Unassigned"}</td>
                <td>${avg}%</td>
                <td>
                    <button class="btn btn-outline btn-sm" onclick="editSubject('${sub.id}')">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteSubject('${sub.id}')">Remove</button>
                </td>
            </tr>
        `;
    }).join("");
}

function openSubjectModal(subject = null) {
    const db = window.CIEStorage.getDB();
    const select = document.getElementById("subTeacher");
    select.innerHTML = `<option value="">-- Unassigned --</option>` + db.teachers.map(t =>
        `<option value="${t.id}">${escapeHtml(t.name)}</option>`
    ).join("");

    document.getElementById("editSubjectId").value = subject ? subject.id : "";
    document.getElementById("subCode").value = subject ? subject.code : "";
    document.getElementById("subName").value = subject ? subject.name : "";
    document.getElementById("subSem").value = subject ? String(subject.semester) : "3";
    select.value = subject ? subject.teacherId : "";
    document.getElementById("subjectModalTitle").textContent = subject ? "Edit Subject" : "Add Subject";
    document.getElementById("subjectModal").classList.add("show");
}

function editSubject(id) {
    const db = window.CIEStorage.getDB();
    const sub = db.subjects.find(s => s.id === id);
    if (sub) openSubjectModal(sub);
}

function deleteSubject(id) {
    const db = window.CIEStorage.getDB();
    db.subjects = db.subjects.filter(s => s.id !== id);
    db.records = db.records.filter(r => r.subjectId !== id);
    window.CIEStorage.saveDB(db);
    refreshAdminDashboard();
    window.CIEStorage.showToast("Subject removed.");
}

document.getElementById("subjectForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const db = window.CIEStorage.getDB();
    const editId = document.getElementById("editSubjectId").value;
    const code = document.getElementById("subCode").value.trim().toUpperCase();
    const name = document.getElementById("subName").value.trim();
    const semester = Number(document.getElementById("subSem").value);
    const teacherId = document.getElementById("subTeacher").value;

    if (editId) {
        const sub = db.subjects.find(s => s.id === editId);
        if (sub) { sub.code = code; sub.name = name; sub.semester = semester; sub.teacherId = teacherId; }
        window.CIEStorage.showToast("Subject updated.");
    } else {
        const newId = "SUB-" + (Date.now() % 10000);
        db.subjects.push({ id: newId, code, name, semester, teacherId });
        db.students.filter(stu => stu.semester === semester).forEach(stu => {
            db.records.push({ studentId: stu.id, subjectId: newId, ia1: 0, ia2: 0, ia3: 0, assignment: 0, attendance: 80 });
        });
        window.CIEStorage.showToast("Subject added.");
    }

    window.CIEStorage.saveDB(db);
    closeModal("subjectModal");
    refreshAdminDashboard();
});

function handleResetDemo() {
    window.CIEStorage.resetDemoData();
    refreshAdminDashboard();
    window.CIEStorage.showToast("Demo data restored to original values.");
}

function closeModal(id) {
    document.getElementById(id).classList.remove("show");
}

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text == null ? "" : String(text);
    return div.innerHTML;
}
