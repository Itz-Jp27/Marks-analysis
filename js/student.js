/* =========================================================
   Student Dashboard Controller (Overview, Attendance, IA Marks)
   ========================================================= */

let studentSession = null;
let currentSummary = null;

document.addEventListener("DOMContentLoaded", () => {
    studentSession = window.CIEAuth.requireRole(["student"], "../");
    if (!studentSession) return;
    renderStudentDashboard();
});

window.onThemeChanged = function () {
    if (currentSummary) {
        window.CIEAnalytics.renderStudentCharts(currentSummary);
    }
};

function switchStudentTab(tabName) {
    document.querySelectorAll(".tab-section").forEach(s => s.classList.remove("active"));
    document.querySelectorAll(".sidebar-nav .nav-item").forEach(b => b.classList.remove("active"));
    document.getElementById("tab-" + tabName).classList.add("active");
    const activeBtn = document.querySelector(`.sidebar-nav .nav-item[data-tab="${tabName}"]`);
    if (activeBtn) activeBtn.classList.add("active");

    const titles = {
        overview: "Student Overview",
        attendance: "Attendance Tracker",
        marks: "IA Marks & Assignments"
    };
    document.getElementById("studentPageTitle").textContent = titles[tabName] || "Student Dashboard";
    document.getElementById("sidebar").classList.remove("open");

    if (currentSummary) {
        window.CIEAnalytics.renderStudentCharts(currentSummary);
    }
}

function renderStudentDashboard() {
    currentSummary = window.CIEStorage.getStudentSummary(studentSession.studentId);
    const stu = currentSummary.student;
    if (!stu) return;

    document.getElementById("stuProfileName").textContent = stu.name;
    document.getElementById("stuProfileMeta").textContent =
        `USN: ${stu.usn} • Semester ${stu.semester} • Section ${stu.section}`;

    document.getElementById("stuOverallAvg").textContent = currentSummary.overallAverage + "%";
    document.getElementById("stuTotalMarks").textContent = currentSummary.totalMarks;
    document.getElementById("stuMaxMarks").textContent = `Out of ${currentSummary.maxPossibleMarks}`;
    document.getElementById("stuAttendance").textContent = currentSummary.attendancePercentage + "%";
    document.getElementById("stuAssignAvg").textContent = currentSummary.assignmentAveragePct + "%";

    // Weak Subjects (< 50%)
    const weakContainer = document.getElementById("weakSubjectsList");
    if (currentSummary.weakSubjects.length === 0) {
        weakContainer.innerHTML = `<div class="alert alert-success" style="grid-column: 1 / -1; margin-bottom: 0;">
            Great work! All subjects are currently above the ${window.CIE_CONFIG.weakThreshold}% benchmark.
        </div>`;
    } else {
        weakContainer.innerHTML = currentSummary.weakSubjects.map(w => `
            <div class="weak-card">
                <h4>${escapeHtml(w.subjectName)} <small style="color: var(--text-muted);">(${escapeHtml(w.subjectCode)})</small></h4>
                <p>Current Average: <strong>${w.currentAverage}%</strong></p>
                <span class="badge badge-warning" style="margin-top: 0.45rem;">${escapeHtml(w.status)}</span>
            </div>
        `).join("");
    }

    // Attendance table
    document.getElementById("studentAttendanceTableBody").innerHTML = currentSummary.subjectDetails.map(d => {
        const isLow = d.attendance < window.CIE_CONFIG.attendanceThreshold;
        const badge = isLow
            ? `<span class="badge badge-warning">Below ${window.CIE_CONFIG.attendanceThreshold}%</span>`
            : `<span class="badge badge-success">Eligible</span>`;
        return `
            <tr>
                <td><strong>${escapeHtml(d.subjectCode)}</strong></td>
                <td>${escapeHtml(d.subjectName)}</td>
                <td><strong>${d.attendance}%</strong></td>
                <td>${badge}</td>
            </tr>
        `;
    }).join("");

    // IA Marks & Assignments table
    document.getElementById("studentMarksTableBody").innerHTML = currentSummary.subjectDetails.map(d => {
        const isWeak = d.subjectAverage < window.CIE_CONFIG.weakThreshold;
        const badge = isWeak
            ? `<span class="badge badge-warning">Needs Improvement</span>`
            : `<span class="badge badge-success">On Track</span>`;
        return `
            <tr>
                <td><strong>${escapeHtml(d.subjectName)}</strong><br><small style="color: var(--text-muted);">${escapeHtml(d.subjectCode)}</small></td>
                <td>${d.ia1}</td>
                <td>${d.ia2}</td>
                <td>${d.ia3}</td>
                <td>${d.assignment}</td>
                <td><strong>${d.subjectAverage}%</strong></td>
                <td>${badge}</td>
            </tr>
        `;
    }).join("");

    window.CIEAnalytics.renderStudentCharts(currentSummary);
}

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text == null ? "" : String(text);
    return div.innerHTML;
}
