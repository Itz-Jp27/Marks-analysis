/* =========================================================
   Teacher Dashboard Controller (Overview, Attendance, IA Marks)
   ========================================================= */

let teacherSession = null;

document.addEventListener("DOMContentLoaded", () => {
    teacherSession = window.CIEAuth.requireRole(["teacher"], "../");
    if (!teacherSession) return;
    document.getElementById("teacherBadge").textContent = teacherSession.displayName;
    populateTeacherSubjects();
    refreshTeacherViews();
});

window.onThemeChanged = function () {
    if (teacherSession) renderTeacherCharts();
};

function switchTeacherTab(tabName) {
    document.querySelectorAll(".tab-section").forEach(s => s.classList.remove("active"));
    document.querySelectorAll(".sidebar-nav .nav-item").forEach(b => b.classList.remove("active"));
    document.getElementById("tab-" + tabName).classList.add("active");
    const activeBtn = document.querySelector(`.sidebar-nav .nav-item[data-tab="${tabName}"]`);
    if (activeBtn) activeBtn.classList.add("active");

    const titles = {
        overview: "Teacher Overview",
        attendance: "Attendance Management",
        marks: "IA Marks & Assignments"
    };
    document.getElementById("teacherPageTitle").textContent = titles[tabName] || "Teacher Dashboard";
    document.getElementById("sidebar").classList.remove("open");
    if (tabName === "overview") renderTeacherCharts();
}

function getAssignedSubjects() {
    const db = window.CIEStorage.getDB();
    const assigned = db.subjects.filter(s => s.teacherId === teacherSession.teacherId);
    return assigned.length ? assigned : db.subjects;
}

function populateTeacherSubjects() {
    const subjects = getAssignedSubjects();
    const select = document.getElementById("teacherSubjectSelect");
    select.innerHTML = subjects.map(s =>
        `<option value="${s.id}">${escapeHtml(s.code)} — ${escapeHtml(s.name)} (Sem ${s.semester})</option>`
    ).join("");
    document.getElementById("kpiAssignedSubjects").textContent = subjects.length;
    document.getElementById("kpiSubjectNames").textContent = subjects.map(s => s.name).join(", ");
}

function getFilteredStudentsForSubject(db, subjectId) {
    const subject = db.subjects.find(s => s.id === subjectId);
    const search = (document.getElementById("teacherSearch").value || "").trim().toLowerCase();
    const secFilter = document.getElementById("teacherSecFilter").value;

    return db.students.filter(s => {
        const matchSem = !subject || s.semester === subject.semester;
        const matchSearch = !search || s.name.toLowerCase().includes(search) || s.usn.toLowerCase().includes(search);
        const matchSec = secFilter === "All" || s.section === secFilter;
        return matchSem && matchSearch && matchSec;
    });
}

function refreshTeacherViews() {
    const db = window.CIEStorage.getDB();
    const subjectId = document.getElementById("teacherSubjectSelect").value;
    const students = getFilteredStudentsForSubject(db, subjectId);

    let sumAvg = 0;
    let sumAtt = 0;
    let recCount = 0;

    const marksRows = [];
    const attRows = [];

    students.forEach(stu => {
        let rec = db.records.find(r => r.studentId === stu.id && r.subjectId === subjectId);
        if (!rec) {
            rec = { studentId: stu.id, subjectId, ia1: 0, ia2: 0, ia3: 0, assignment: 0, attendance: 75 };
        }
        const avg = window.CIEStorage.calculateSubjectAverage(rec).toFixed(1);
        sumAvg += Number(avg);
        sumAtt += Number(rec.attendance);
        recCount++;

        const isLowAtt = Number(rec.attendance) < window.CIE_CONFIG.attendanceThreshold;
        const attBadge = isLowAtt
            ? `<span class="badge badge-warning">Below ${window.CIE_CONFIG.attendanceThreshold}%</span>`
            : `<span class="badge badge-success">Eligible</span>`;

        attRows.push(`
            <tr>
                <td><strong>${escapeHtml(stu.usn)}</strong></td>
                <td>${escapeHtml(stu.name)}</td>
                <td>Sem ${stu.semester} • ${escapeHtml(stu.section)}</td>
                <td><input type="number" class="table-input" id="att-${stu.id}" value="${rec.attendance}" min="0" max="100"></td>
                <td>${attBadge}</td>
                <td><button class="btn btn-accent btn-sm" onclick="saveStudentAttendance('${stu.id}')">Save</button></td>
            </tr>
        `);

        marksRows.push(`
            <tr>
                <td><strong>${escapeHtml(stu.usn)}</strong></td>
                <td>${escapeHtml(stu.name)}</td>
                <td>${escapeHtml(stu.section)}</td>
                <td><input type="number" class="table-input" id="ia1-${stu.id}" value="${rec.ia1}" min="0" max="30"></td>
                <td><input type="number" class="table-input" id="ia2-${stu.id}" value="${rec.ia2}" min="0" max="30"></td>
                <td><input type="number" class="table-input" id="ia3-${stu.id}" value="${rec.ia3}" min="0" max="30"></td>
                <td><input type="number" class="table-input" id="assign-${stu.id}" value="${rec.assignment}" min="0" max="10"></td>
                <td><strong>${avg}%</strong></td>
                <td><button class="btn btn-accent btn-sm" onclick="saveStudentMarks('${stu.id}')">Save</button></td>
            </tr>
        `);
    });

    document.getElementById("teacherAttendanceBody").innerHTML = attRows.length
        ? attRows.join("")
        : `<tr><td colspan="6">No students enrolled for this filter.</td></tr>`;

    document.getElementById("teacherMarksBody").innerHTML = marksRows.length
        ? marksRows.join("")
        : `<tr><td colspan="9">No students enrolled for this filter.</td></tr>`;

    document.getElementById("kpiTeacherStudents").textContent = recCount;
    document.getElementById("kpiTeacherAvgMarks").textContent = (recCount ? (sumAvg / recCount).toFixed(1) : "0.0") + "%";
    document.getElementById("kpiTeacherAvgAtt").textContent = (recCount ? (sumAtt / recCount).toFixed(1) : "0.0") + "%";

    renderTeacherCharts();
}

function saveStudentAttendance(studentId) {
    const alertEl = document.getElementById("attValidationAlert");
    alertEl.style.display = "none";
    const rawAtt = document.getElementById(`att-${studentId}`).value;
    if (rawAtt === "" || rawAtt === null) {
        alertEl.textContent = "Attendance percentage cannot be empty.";
        alertEl.style.display = "block";
        window.CIEStorage.showToast("Attendance percentage cannot be empty.", true);
        return;
    }
    const attendance = Number(rawAtt);
    if (attendance < 0 || attendance > 100) {
        alertEl.textContent = "Attendance percentage must be between 0 and 100.";
        alertEl.style.display = "block";
        window.CIEStorage.showToast("Attendance percentage must be between 0 and 100.", true);
        return;
    }

    const db = window.CIEStorage.getDB();
    const subjectId = document.getElementById("teacherSubjectSelect").value;
    let rec = db.records.find(r => r.studentId === studentId && r.subjectId === subjectId);
    if (rec) {
        rec.attendance = attendance;
    } else {
        db.records.push({ studentId, subjectId, ia1: 0, ia2: 0, ia3: 0, assignment: 0, attendance });
    }
    window.CIEStorage.saveDB(db);
    window.CIEStorage.showToast("Attendance updated!");
    refreshTeacherViews();
}

function saveStudentMarks(studentId) {
    const alertEl = document.getElementById("validationAlert");
    alertEl.style.display = "none";

    const cfg = window.CIE_CONFIG;
    const rawIa1 = document.getElementById(`ia1-${studentId}`).value;
    const rawIa2 = document.getElementById(`ia2-${studentId}`).value;
    const rawIa3 = document.getElementById(`ia3-${studentId}`).value;
    const rawAssign = document.getElementById(`assign-${studentId}`).value;

    if ([rawIa1, rawIa2, rawIa3, rawAssign].some(v => v === "" || v === null)) {
        showValidationError("All IA and assignment fields are mandatory.");
        return;
    }

    const ia1 = Number(rawIa1);
    const ia2 = Number(rawIa2);
    const ia3 = Number(rawIa3);
    const assignment = Number(rawAssign);

    if (ia1 < 0 || ia1 > cfg.ia1Max || ia2 < 0 || ia2 > cfg.ia2Max || ia3 < 0 || ia3 > cfg.ia3Max) {
        showValidationError(`IA marks must be between 0 and ${cfg.ia1Max}.`);
        return;
    }
    if (assignment < 0 || assignment > cfg.assignmentMax) {
        showValidationError(`Assignment marks must be between 0 and ${cfg.assignmentMax}.`);
        return;
    }

    const db = window.CIEStorage.getDB();
    const subjectId = document.getElementById("teacherSubjectSelect").value;
    let rec = db.records.find(r => r.studentId === studentId && r.subjectId === subjectId);
    if (rec) {
        rec.ia1 = ia1;
        rec.ia2 = ia2;
        rec.ia3 = ia3;
        rec.assignment = assignment;
    } else {
        db.records.push({ studentId, subjectId, ia1, ia2, ia3, assignment, attendance: 75 });
    }

    window.CIEStorage.saveDB(db);
    window.CIEStorage.showToast("Marks saved!");
    refreshTeacherViews();
}

function showValidationError(msg) {
    const alertEl = document.getElementById("validationAlert");
    alertEl.textContent = msg;
    alertEl.style.display = "block";
    window.CIEStorage.showToast(msg, true);
}

function renderTeacherCharts() {
    const db = window.CIEStorage.getDB();
    const subjectId = document.getElementById("teacherSubjectSelect").value;
    const colors = window.getChartThemeColors();
    const students = getFilteredStudentsForSubject(db, subjectId);

    const labels = [];
    const averages = [];
    let sumIa1 = 0, sumIa2 = 0, sumIa3 = 0, count = 0;

    students.forEach(stu => {
        const rec = db.records.find(r => r.studentId === stu.id && r.subjectId === subjectId);
        if (rec) {
            labels.push(stu.name.split(" ")[0]);
            averages.push(Number(window.CIEStorage.calculateSubjectAverage(rec).toFixed(1)));
            sumIa1 += Number(rec.ia1);
            sumIa2 += Number(rec.ia2);
            sumIa3 += Number(rec.ia3);
            count++;
        }
    });

    window.CIEAnalytics.renderChart("teacherPerfChart", {
        type: "bar",
        data: {
            labels,
            datasets: [{
                label: "Subject Average (%)",
                data: averages,
                backgroundColor: averages.map(v => v < window.CIE_CONFIG.weakThreshold ? colors.amber : colors.emerald),
                borderRadius: 5
            }]
        },
        options: window.CIEAnalytics.baseOptions(100)
    });

    const n = count || 1;
    window.CIEAnalytics.renderChart("teacherIAChart", {
        type: "bar",
        data: {
            labels: ["IA 1", "IA 2", "IA 3"],
            datasets: [{
                label: "Class Average (out of 30)",
                data: [Number((sumIa1 / n).toFixed(1)), Number((sumIa2 / n).toFixed(1)), Number((sumIa3 / n).toFixed(1))],
                backgroundColor: ["#3b82f6", "#1e3a8a", "#10b981"],
                borderRadius: 6
            }]
        },
        options: window.CIEAnalytics.baseOptions(window.CIE_CONFIG.ia1Max)
    });
}

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text == null ? "" : String(text);
    return div.innerHTML;
}
