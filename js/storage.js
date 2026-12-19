/* =========================================================
   LocalStorage Persistence & Academic Calculation Engine
   ========================================================= */

window.CIEStorage = (function () {
    const STORAGE_KEY = "cie_analyzer_db_v2";

    function cloneDemoData() {
        return JSON.parse(JSON.stringify(window.CIE_DEMO_DATA));
    }

    function getDB() {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            const initial = cloneDemoData();
            localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
            return initial;
        }
        return JSON.parse(raw);
    }

    function saveDB(db) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    }

    function resetDemoData() {
        const fresh = cloneDemoData();
        saveDB(fresh);
        return fresh;
    }

    // ==================== CALCULATION FUNCTIONS ====================

    function calculateIAAverage(record) {
        return (Number(record.ia1) + Number(record.ia2) + Number(record.ia3)) / 3;
    }

    function calculateSubjectAverage(record) {
        const cfg = window.CIE_CONFIG;
        const iaAvg = calculateIAAverage(record);
        const iaComponent = (iaAvg / cfg.ia1Max) * 100 * cfg.iaWeightage;
        const assignComponent = (Number(record.assignment) / cfg.assignmentMax) * 100 * cfg.assignmentWeightage;
        return iaComponent + assignComponent;
    }

    function calculateRawTotal(record) {
        return Number(record.ia1) + Number(record.ia2) + Number(record.ia3) + Number(record.assignment);
    }

    function getStudentSummary(studentId) {
        const db = getDB();
        const student = db.students.find(s => s.id === studentId);
        const records = db.records.filter(r => r.studentId === studentId);

        let totalRaw = 0;
        let sumSubjAvg = 0;
        let sumAttendance = 0;
        let sumAssignmentPct = 0;
        const subjectDetails = [];
        const weakSubjects = [];

        records.forEach(rec => {
            const subj = db.subjects.find(s => s.id === rec.subjectId);
            if (!subj) return;
            const iaAvg = calculateIAAverage(rec);
            const subjAvg = calculateSubjectAverage(rec);
            const rawTotal = calculateRawTotal(rec);
            const assignPct = (Number(rec.assignment) / window.CIE_CONFIG.assignmentMax) * 100;

            totalRaw += rawTotal;
            sumSubjAvg += subjAvg;
            sumAttendance += Number(rec.attendance);
            sumAssignmentPct += assignPct;

            const detail = {
                subjectId: subj.id,
                subjectCode: subj.code,
                subjectName: subj.name,
                ia1: Number(rec.ia1),
                ia2: Number(rec.ia2),
                ia3: Number(rec.ia3),
                iaAvg: Number(iaAvg.toFixed(1)),
                assignment: Number(rec.assignment),
                assignmentPct: Number(assignPct.toFixed(1)),
                attendance: Number(rec.attendance),
                subjectAverage: Number(subjAvg.toFixed(1)),
                rawTotal
            };
            subjectDetails.push(detail);

            if (subjAvg < window.CIE_CONFIG.weakThreshold) {
                weakSubjects.push({
                    subjectName: subj.name,
                    subjectCode: subj.code,
                    currentAverage: Number(subjAvg.toFixed(1)),
                    status: "Needs Improvement"
                });
            }
        });

        const count = subjectDetails.length || 1;
        return {
            student,
            subjectDetails,
            weakSubjects,
            totalMarks: totalRaw,
            maxPossibleMarks: subjectDetails.length * (window.CIE_CONFIG.ia1Max + window.CIE_CONFIG.ia2Max + window.CIE_CONFIG.ia3Max + window.CIE_CONFIG.assignmentMax),
            overallAverage: Number((sumSubjAvg / count).toFixed(1)),
            attendancePercentage: Number((sumAttendance / count).toFixed(1)),
            assignmentAveragePct: Number((sumAssignmentPct / count).toFixed(1))
        };
    }

    function showToast(message, isError = false) {
        const el = document.getElementById("toast");
        if (!el) return;
        el.textContent = message;
        el.className = "toast show" + (isError ? " error" : "");
        clearTimeout(window.__toastTimer);
        window.__toastTimer = setTimeout(() => {
            el.classList.remove("show");
        }, 2800);
    }

    return {
        getDB,
        saveDB,
        resetDemoData,
        calculateIAAverage,
        calculateSubjectAverage,
        calculateRawTotal,
        getStudentSummary,
        showToast
    };
})();
