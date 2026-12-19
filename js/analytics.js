/* =========================================================
   Chart.js Analytics Helper (Supports Light & Dark Themes)
   ========================================================= */

window.CIEAnalytics = (function () {
    const chartInstances = {};

    function renderChart(canvasId, config) {
        const canvas = document.getElementById(canvasId);
        if (!canvas || typeof Chart === "undefined") return;
        if (chartInstances[canvasId]) {
            chartInstances[canvasId].destroy();
        }
        chartInstances[canvasId] = new Chart(canvas, config);
    }

    function baseOptions(maxVal = 100) {
        const colors = window.getChartThemeColors();
        return {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: colors.text, boxWidth: 12, font: { size: 11 } }
                }
            },
            scales: {
                x: {
                    ticks: { color: colors.text, font: { size: 11 } },
                    grid: { color: colors.grid }
                },
                y: {
                    beginAtZero: true,
                    suggestedMax: maxVal,
                    ticks: { color: colors.text, font: { size: 11 } },
                    grid: { color: colors.grid }
                }
            }
        };
    }

    function renderStudentCharts(summary) {
        const colors = window.getChartThemeColors();
        const details = summary.subjectDetails;
        const labels = details.map(d => d.subjectName);

        // 1. IA 1 vs IA 2 vs IA 3 Comparison
        renderChart("stuIAComparisonChart", {
            type: "bar",
            data: {
                labels,
                datasets: [
                    { label: "IA 1 (30)", data: details.map(d => d.ia1), backgroundColor: "#3b82f6", borderRadius: 4 },
                    { label: "IA 2 (30)", data: details.map(d => d.ia2), backgroundColor: "#1e3a8a", borderRadius: 4 },
                    { label: "IA 3 (30)", data: details.map(d => d.ia3), backgroundColor: "#10b981", borderRadius: 4 }
                ]
            },
            options: baseOptions(window.CIE_CONFIG.ia1Max)
        });

        // 2. Subject-wise Performance Bar Chart
        renderChart("stuSubjectBarChart", {
            type: "bar",
            data: {
                labels,
                datasets: [{
                    label: "Subject Average (%)",
                    data: details.map(d => d.subjectAverage),
                    backgroundColor: details.map(d => d.subjectAverage < window.CIE_CONFIG.weakThreshold ? colors.amber : colors.emerald),
                    borderRadius: 6
                }]
            },
            options: baseOptions(100)
        });

        // 3. Attendance Overview
        renderChart("stuAttendanceChart", {
            type: "line",
            data: {
                labels,
                datasets: [{
                    label: "Attendance (%)",
                    data: details.map(d => d.attendance),
                    borderColor: colors.navy,
                    backgroundColor: "rgba(30, 58, 138, 0.12)",
                    fill: true,
                    tension: 0.3
                }]
            },
            options: baseOptions(100)
        });

        // 4. Overall Academic Performance (Doughnut)
        const avg = summary.overallAverage;
        renderChart("stuOverallChart", {
            type: "doughnut",
            data: {
                labels: ["Achieved (%)", "Remaining (%)"],
                datasets: [{
                    data: [avg, Math.max(0, Number((100 - avg).toFixed(1)))],
                    backgroundColor: [colors.emerald, colors.grid],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: "68%",
                plugins: {
                    legend: { labels: { color: colors.text } }
                }
            }
        });

        // 5. Assignment Performance Chart
        renderChart("stuAssignmentChart", {
            type: "bar",
            data: {
                labels,
                datasets: [{
                    label: "Assignment Score (%)",
                    data: details.map(d => d.assignmentPct),
                    backgroundColor: colors.indigo,
                    borderRadius: 6
                }]
            },
            options: baseOptions(100)
        });
    }

    return {
        renderChart,
        baseOptions,
        renderStudentCharts
    };
})();
