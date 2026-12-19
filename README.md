# CIE Marks Analyzer & Student Performance Tracker

**III Semester Java Mini Project**  
A responsive web-based academic dashboard for managing Continuous Internal Evaluation (IA 1, IA 2, IA 3), assignments, attendance, and student performance analytics, paired with a separate Core Java OOP source project.

---

## 1. Features

- **Role-Based Demo Authentication (`login.html`):**
  - **Admin:** Overview KPIs, Student/Teacher/Subject CRUD, Search & Filter, Improvement Tracking, Reset Demo Data.
  - **Teacher:** Assigned subjects, IA 1–3 (0–30), Assignment (0–10), and Attendance (0–100%) entry with strict validation, plus subject analytics.
  - **Student:** Academic profile, KPIs, subject-wise marks table, automatic Weak Subject Identification (`< 50%` → *Needs Improvement*), and 5 interactive Chart.js charts.
- **Printable Performance Report (`reports/report.html`):** Formatted academic report with Print / Save as PDF support.
- **Light & Dark Mode:** Theme switcher in the header persisted via `LocalStorage`, with all charts, tables, cards, and modals themed cleanly.
- **GitHub Pages Ready:** Uses relative paths, Vanilla JS, Chart.js CDN, and `LocalStorage` with zero backend server dependency.

---

## 2. Technologies Used

- **Website:** HTML5, CSS3, Vanilla JavaScript, Chart.js, Browser `LocalStorage`
- **Core Java Project (`java-source/`):** JDK 17, OOP (Abstraction, Interfaces, Inheritance, Encapsulation, Polymorphism), `ArrayList`, `HashMap`, Custom Exception Handling, File Handling (`BufferedReader` / `BufferedWriter`)

---

## 3. Demo Login Credentials

| Role | Username | Password |
| :--- | :--- | :--- |
| **Admin** | `admin` | `admin123` |
| **Teacher** | `teacher` | `teacher123` |
| **Student** | `student` | `student123` |

*(Demonstration credentials only; not production security.)*

---

## 4. Core Java OOP Concepts Demonstrated (`java-source/`)

| Concept | Implementation |
| :--- | :--- |
| **Abstraction & Interfaces** | `User` (abstract class) and `Evaluable` (interface) |
| **Inheritance** | `Admin`, `Teacher`, and `Student` extend `User` |
| **Encapsulation** | Private fields + validated setters in `StudentMarks` and `Attendance` |
| **Polymorphism** | Overridden `getRoleDescription()` in subclasses; overloaded `calculateOverallAverage(...)` in `PerformanceAnalyzer` |
| **Collections** | `ArrayList<StudentMarks>` and `HashMap<String, ArrayList<StudentMarks>>` |
| **Exception Handling** | Custom `InvalidMarksException` for out-of-range marks/attendance and missing records |
| **File Handling** | `DataManager` writes and reads `cie_records.csv` |

---

## 5. How to Run Locally

### Website
1. Open `cie-marks-analyzer/login.html` in a local static server (e.g., VS Code **Live Server**, or `python -m http.server 8000` inside `cie-marks-analyzer/`).
2. Visit `http://localhost:8000/login.html`.

### Core Java Source Project
1. Open **Eclipse IDE** → **File → Open Projects from File System...** → select `cie-marks-analyzer/java-source`.
2. Right-click `src/com/rnsit/cie/Main.java` → **Run As → Java Application**.

---

## 6. GitHub Pages Deployment Instructions

1. Push the contents of `cie-marks-analyzer/` to a GitHub repository.
2. Go to **Settings → Pages** in your repository.
3. Under **Build and deployment**, select **Deploy from a branch**, choose **`main`** and **`/ (root)`**, then click **Save**.
4. Open your published URL: `https://<your-username>.github.io/<repo-name>/`.

---

## 7. Current Limitations

- GitHub Pages hosts static files only; the deployed website stores demo changes in the user's browser `LocalStorage` and is **not** connected to the Java backend.
- Demo login credentials are for classroom presentation only.
