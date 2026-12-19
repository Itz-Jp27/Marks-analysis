package com.rnsit.cie;

import java.util.ArrayList;
import java.util.HashMap;

/**
 * Analyzes student performance using ArrayList and HashMap.
 * Demonstrates Method Overloading (Compile-time Polymorphism).
 */
public class PerformanceAnalyzer {

    private final HashMap<String, ArrayList<StudentMarks>> recordsByUsn = new HashMap<>();

    public void addRecord(StudentMarks record) {
        recordsByUsn.computeIfAbsent(record.getStudentUsn(), k -> new ArrayList<>()).add(record);
    }

    public ArrayList<StudentMarks> getRecordsForStudent(String usn) throws InvalidMarksException {
        ArrayList<StudentMarks> list = recordsByUsn.get(usn);
        if (list == null || list.isEmpty()) {
            throw new InvalidMarksException("No marks found for USN: " + usn);
        }
        return list;
    }

    // Method Overloading #1: Overall average across all subjects for a student
    public double calculateOverallAverage(ArrayList<StudentMarks> records) {
        if (records.isEmpty()) return 0.0;
        double sum = 0.0;
        for (StudentMarks m : records) {
            sum += m.calculateSubjectAverage();
        }
        return sum / records.size();
    }

    // Method Overloading #2: Overall average with a minimum attendance filter
    public double calculateOverallAverage(ArrayList<StudentMarks> records, double minAttendance) {
        double sum = 0.0;
        int count = 0;
        for (StudentMarks m : records) {
            if (m.getAttendance().getPercentage() >= minAttendance) {
                sum += m.calculateSubjectAverage();
                count++;
            }
        }
        return count == 0 ? 0.0 : sum / count;
    }

    public ArrayList<StudentMarks> findWeakSubjects(ArrayList<StudentMarks> records) {
        ArrayList<StudentMarks> weak = new ArrayList<>();
        for (StudentMarks m : records) {
            if (m.calculateSubjectAverage() < 50.0) {
                weak.add(m);
            }
        }
        return weak;
    }
}
