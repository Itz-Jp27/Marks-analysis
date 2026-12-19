package com.rnsit.cie;

import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.util.ArrayList;

/**
 * Demonstrates Java File Handling by saving and reading CIE records in CSV format.
 */
public class DataManager {

    private final String filePath;

    public DataManager(String filePath) {
        this.filePath = filePath;
    }

    public void saveToCsv(ArrayList<StudentMarks> records) throws IOException {
        try (BufferedWriter writer = new BufferedWriter(new FileWriter(filePath))) {
            writer.write("USN,SubjectCode,SubjectName,IA1,IA2,IA3,Assignment,Attendance,Average,Status");
            writer.newLine();
            for (StudentMarks m : records) {
                writer.write(String.format("%s,%s,%s,%.1f,%.1f,%.1f,%.1f,%.1f,%.1f,%s",
                        m.getStudentUsn(),
                        m.getSubject().getCode(),
                        m.getSubject().getName(),
                        m.getIa1(), m.getIa2(), m.getIa3(),
                        m.getAssignment(),
                        m.getAttendance().getPercentage(),
                        m.calculateSubjectAverage(),
                        m.getPerformanceStatus()));
                writer.newLine();
            }
        }
    }

    public ArrayList<String> readCsvLines() throws IOException {
        ArrayList<String> lines = new ArrayList<>();
        try (BufferedReader reader = new BufferedReader(new FileReader(filePath))) {
            String line;
            while ((line = reader.readLine()) != null) {
                lines.add(line);
            }
        }
        return lines;
    }
}
