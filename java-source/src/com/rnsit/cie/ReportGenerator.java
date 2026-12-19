package com.rnsit.cie;

import java.util.ArrayList;

/**
 * Generates formatted academic performance reports for console output.
 */
public class ReportGenerator {

    public void printStudentReport(Student student, PerformanceAnalyzer analyzer) throws InvalidMarksException {
        ArrayList<StudentMarks> records = analyzer.getRecordsForStudent(student.getUsn());
        double overall = analyzer.calculateOverallAverage(records);
        ArrayList<StudentMarks> weak = analyzer.findWeakSubjects(records);

        System.out.println("====================================================");
        System.out.println("  " + student.getRoleDescription());
        System.out.println("====================================================");
        for (StudentMarks m : records) {
            System.out.printf("  %-22s | IA1:%4.1f IA2:%4.1f IA3:%4.1f | Assign:%4.1f | Att:%5.1f%% | Avg:%5.1f%% [%s]%n",
                    m.getSubject().getName(), m.getIa1(), m.getIa2(), m.getIa3(),
                    m.getAssignment(), m.getAttendance().getPercentage(),
                    m.calculateSubjectAverage(), m.getPerformanceStatus());
        }
        System.out.printf("  Overall Average: %.1f%%%n", overall);
        if (!weak.isEmpty()) {
            System.out.print("  Subjects Needing Improvement: ");
            for (int i = 0; i < weak.size(); i++) {
                if (i > 0) System.out.print(", ");
                System.out.print(weak.get(i).getSubject().getName());
            }
            System.out.println();
        }
        System.out.println("====================================================");
    }
}
