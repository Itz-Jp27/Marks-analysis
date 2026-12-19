package com.rnsit.cie;

import java.io.IOException;
import java.util.ArrayList;

/**
 * Entry point demonstrating Core Java & OOP concepts for the CIE Marks Analyzer.
 */
public class Main {

    public static void main(String[] args) {
        // Polymorphism: User references holding Admin, Teacher, and Student objects
        ArrayList<User> users = new ArrayList<>();
        Admin admin = new Admin("ADM-1", "System Administrator", "CSE");
        Teacher teacher = new Teacher("TCH-1", "Dr. Meenakshi Rao", "24CS301");
        Student student = new Student("STU-1", "Aarav Kulkarni", "24CS418", 3, "A");

        users.add(admin);
        users.add(teacher);
        users.add(student);

        System.out.println("=== REGISTERED ROLES (POLYMORPHISM) ===");
        for (User u : users) {
            System.out.println(" - " + u.getRoleDescription());
        }

        Subject javaSub = new Subject("24CS301", "OOP with Java", 3);
        Subject dsSub = new Subject("24CS302", "Data Structures", 3);
        Subject coSub = new Subject("24CS303", "Computer Organization", 3);

        PerformanceAnalyzer analyzer = new PerformanceAnalyzer();
        ArrayList<StudentMarks> allRecords = new ArrayList<>();

        try {
            StudentMarks m1 = new StudentMarks(student.getUsn(), javaSub, 24, 26, 27, 9, 92);
            StudentMarks m2 = new StudentMarks(student.getUsn(), dsSub, 20, 22, 24, 8, 88);
            StudentMarks m3 = new StudentMarks(student.getUsn(), coSub, 11, 13, 14, 5, 74);

            allRecords.add(m1);
            allRecords.add(m2);
            allRecords.add(m3);

            for (StudentMarks rec : allRecords) {
                analyzer.addRecord(rec);
            }

            // Generate formatted report
            ReportGenerator reportGen = new ReportGenerator();
            reportGen.printStudentReport(student, analyzer);

            // File Handling: Save & read CSV
            DataManager dataManager = new DataManager("cie_records.csv");
            dataManager.saveToCsv(allRecords);
            System.out.println("Saved " + dataManager.readCsvLines().size() + " lines to cie_records.csv");

            // Exception Handling demo: trigger InvalidMarksException
            System.out.println("\nTesting validation with invalid IA mark (35 > 30)...");
            new StudentMarks(student.getUsn(), javaSub, 35, 20, 20, 8, 90);

        } catch (InvalidMarksException e) {
            System.out.println("Caught Expected Validation Error: " + e.getMessage());
        } catch (IOException e) {
            System.err.println("File I/O Error: " + e.getMessage());
        }
    }
}
