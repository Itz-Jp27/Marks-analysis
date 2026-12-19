/* =========================================================
   Demo Authentication & Role-Based Navigation Guard
   ========================================================= */

window.CIEAuth = (function () {
    const SESSION_KEY = "cie_session_v1";

    const DEMO_ACCOUNTS = {
        admin: {
            username: "admin",
            password: "admin123",
            role: "admin",
            displayName: "System Administrator",
            redirect: "admin/dashboard.html"
        },
        teacher: {
            username: "teacher",
            password: "teacher123",
            role: "teacher",
            teacherId: "TCH-1",
            displayName: "Dr. Meenakshi Rao",
            redirect: "teacher/dashboard.html"
        },
        student: {
            username: "student",
            password: "student123",
            role: "student",
            studentId: "STU-1",
            displayName: "Aarav Kulkarni",
            redirect: "student/dashboard.html"
        }
    };

    function login(username, password) {
        const key = (username || "").trim().toLowerCase();
        const account = DEMO_ACCOUNTS[key];
        if (!account || account.password !== (password || "").trim()) {
            return { ok: false, error: "Invalid username or password. Please use the demo credentials shown." };
        }
        const session = {
            username: account.username,
            role: account.role,
            displayName: account.displayName,
            teacherId: account.teacherId || null,
            studentId: account.studentId || null
        };
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
        return { ok: true, session, redirect: account.redirect };
    }

    function getSession() {
        const raw = localStorage.getItem(SESSION_KEY);
        return raw ? JSON.parse(raw) : null;
    }

    function logout(rootPrefix = "../") {
        localStorage.removeItem(SESSION_KEY);
        window.location.href = rootPrefix + "login.html";
    }

    function requireRole(allowedRoles, rootPrefix = "../") {
        const session = getSession();
        if (!session) {
            window.location.href = rootPrefix + "login.html";
            return null;
        }
        if (!allowedRoles.includes(session.role)) {
            const target = DEMO_ACCOUNTS[session.role]?.redirect || "login.html";
            window.location.href = rootPrefix + target;
            return null;
        }
        return session;
    }

    return {
        login,
        getSession,
        logout,
        requireRole,
        DEMO_ACCOUNTS
    };
})();
