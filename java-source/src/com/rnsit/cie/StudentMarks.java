package com.rnsit.cie;

/**
 * Stores IA 1, IA 2, IA 3, Assignment marks, and Attendance for one student-subject pair.
 * Implements Evaluable interface and validates inputs using InvalidMarksException.
 */
public class StudentMarks implements Evaluable {

    public static final double IA_MAX = 30.0;
    public static final double ASSIGNMENT_MAX = 10.0;

    private final String studentUsn;
    private final Subject subject;
    private double ia1;
    private double ia2;
    private double ia3;
    private double assignment;
    private final Attendance attendance;

    public StudentMarks(String studentUsn, Subject subject,
                        double ia1, double ia2, double ia3,
                        double assignment, double attendancePct) throws InvalidMarksException {
        this.studentUsn = studentUsn;
        this.subject = subject;
        setMarks(ia1, ia2, ia3, assignment);
        this.attendance = new Attendance(attendancePct);
    }

    public void setMarks(double ia1, double ia2, double ia3, double assignment) throws InvalidMarksException {
        if (ia1 < 0 || ia1 > IA_MAX || ia2 < 0 || ia2 > IA_MAX || ia3 < 0 || ia3 > IA_MAX) {
            throw new InvalidMarksException("IA marks must be between 0 and " + IA_MAX + ".");
        }
        if (assignment < 0 || assignment > ASSIGNMENT_MAX) {
            throw new InvalidMarksException("Assignment marks must be between 0 and " + ASSIGNMENT_MAX + ".");
        }
        this.ia1 = ia1;
        this.ia2 = ia2;
        this.ia3 = ia3;
        this.assignment = assignment;
    }

    public String getStudentUsn() { return studentUsn; }
    public Subject getSubject() { return subject; }
    public double getIa1() { return ia1; }
    public double getIa2() { return ia2; }
    public double getIa3() { return ia3; }
    public double getAssignment() { return assignment; }
    public Attendance getAttendance() { return attendance; }

    public double calculateIAAverage() {
        return (ia1 + ia2 + ia3) / 3.0;
    }

    @Override
    public double calculateSubjectAverage() {
        double iaAvg = calculateIAAverage();
        return (iaAvg / IA_MAX * 100.0 * 0.9) + (assignment / ASSIGNMENT_MAX * 100.0 * 0.1);
    }

    @Override
    public String getPerformanceStatus() {
        return calculateSubjectAverage() < 50.0 ? "Needs Improvement" : "On Track";
    }
}
