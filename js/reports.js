/* =========================================================
   Printable Performance Report Controller
   ========================================================= */

let reportSession = null;

document.addEventListener("DOMContentLoaded", () => {
    reportSession = window.CIEAuth.requireRole(["student", "teacher", "admin"], "../");
    if (!reportSession) return;

    const backLink = document.getElementById("backToDashLink");
    backLink.href = "../" + window.CIEAuth.DEMO_ACCOUNTS[reportSession.role].redirect;

    document.getElementById("repDate").textContent = new Date().toLocaleDateString("en-IN", {
        day: "2-digit", month: "short", year: "numeric"
    });

    if (reportSession.role === "admin" || reportSession.role === "teacher") {
        const db = window.CIEStorage.getDB();
        const select = document.getElementById("reportStudentSelect");
        select.innerHTML = db.students.map(s =>
            `<option value="${s.id}">${escapeHtml(s.usn)} — ${escapeHtml(s.name)}</option>`
        ).join("");
        document.getElementById("reportSelectorBar").style.display = "block";
    }

    renderReport();
});

window.onThemeChanged = function () {
    if (reportSession) renderReport();
};

function renderReport() {
    const studentId = reportSession.role === "student"
        ? reportSession.studentId
        : document.getElementById("reportStudentSelect").value;

    const summary = window.CIEStorage.getStudentSummary(studentId);
    const stu = summary.student;
    if (!stu) return;

    document.getElementById("repStudentInfo").textContent =
        `${stu.name} | USN: ${stu.usn} | Semester ${stu.semester} | Section ${stu.section}`;

    document.getElementById("repOverallAvg").textContent = summary.overallAverage + "%";
    document.getElementById("repTotalMarks").textContent = `${summary.totalMarks} / ${summary.maxPossibleMarks}`;
    document.getElementById("repAttendance").textContent = summary.attendancePercentage + "%";
    document.getElementById("repAssignAvg").textContent = summary.assignmentAveragePct + "%";

    document.getElementById("repTableBody").innerHTML = summary.subjectDetails.map(d => {
        const isWeak = d.subjectAverage < window.CIE_CONFIG.weakThreshold;
        return `
            <tr>
                <td><strong>${escapeHtml(d.subjectName)}</strong> (${escapeHtml(d.subjectCode)})</td>
                <td>${d.ia1}</td>
                <td>${d.ia2}</td>
                <td>${d.ia3}</td>
                <td>${d.assignment}</td>
                <td>${d.attendance}%</td>
                <td><strong>${d.subjectAverage}%</strong></td>
                <td>${isWeak ? `<span class="badge badge-warning">Needs Improvement</span>` : `<span class="badge badge-success">Satisfactory</span>`}</td>
            </tr>
        `;
    }).join("");

    const summaryBox = document.getElementById("repSummaryBox");
    if (summary.weakSubjects.length > 0) {
        const names = summary.weakSubjects.map(w => `${w.subjectName} (${w.currentAverage}%)`).join(", ");
        summaryBox.className = "alert alert-error";
        summaryBox.textContent = `Academic Focus Recommended: ${names}. Additional practice and faculty guidance are encouraged.`;
    } else {
        summaryBox.className = "alert alert-success";
        summaryBox.textContent = `Performance Summary: Consistent academic progress across all ${summary.subjectDetails.length} subjects with ${summary.overallAverage}% overall average and ${summary.attendancePercentage}% attendance.`;
    }

    const colors = window.getChartThemeColors();
    const labels = summary.subjectDetails.map(d => d.subjectName);

    window.CIEAnalytics.renderChart("repIAChart", {
        type: "bar",
        data: {
            labels,
            datasets: [
                { label: "IA 1", data: summary.subjectDetails.map(d => d.ia1), backgroundColor: "#3b82f6" },
                { label: "IA 2", data: summary.subjectDetails.map(d => d.ia2), backgroundColor: "#1e3a8a" },
                { label: "IA 3", data: summary.subjectDetails.map(d => d.ia3), backgroundColor: "#10b981" }
            ]
        },
        options: window.CIEAnalytics.baseOptions(window.CIE_CONFIG.ia1Max)
    });

    window.CIEAnalytics.renderChart("repSubjChart", {
        type: "bar",
        data: {
            labels,
            datasets: [{
                label: "Subject Average (%)",
                data: summary.subjectDetails.map(d => d.subjectAverage),
                backgroundColor: summary.subjectDetails.map(d => d.subjectAverage < window.CIE_CONFIG.weakThreshold ? colors.amber : colors.emerald)
            }]
        },
        options: window.CIEAnalytics.baseOptions(100)
    });
}

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text == null ? "" : String(text);
    return div.innerHTML;
}
