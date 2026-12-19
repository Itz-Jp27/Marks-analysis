/* =========================================================
   Light / Dark Theme Manager (Persisted in LocalStorage)
   ========================================================= */

(function () {
    const THEME_KEY = "cie_theme";

    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem(THEME_KEY, theme);
        const btn = document.getElementById("themeToggleBtn");
        if (btn) {
            btn.textContent = theme === "dark" ? "☀ Light Mode" : "🌙 Dark Mode";
        }
        if (typeof window.onThemeChanged === "function") {
            window.onThemeChanged(theme);
        }
    }

    function initTheme() {
        const saved = localStorage.getItem(THEME_KEY) || "light";
        applyTheme(saved);
    }

    window.toggleTheme = function () {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        applyTheme(current === "dark" ? "light" : "dark");
    };

    window.getChartThemeColors = function () {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        return {
            text: isDark ? "#cbd5e1" : "#334155",
            grid: isDark ? "rgba(148, 163, 184, 0.16)" : "rgba(15, 23, 42, 0.08)",
            navy: isDark ? "#60a5fa" : "#1e3a8a",
            emerald: isDark ? "#34d399" : "#059669",
            amber: isDark ? "#fbbf24" : "#d97706",
            indigo: isDark ? "#818cf8" : "#4f46e5"
        };
    };

    document.addEventListener("DOMContentLoaded", initTheme);
})();
