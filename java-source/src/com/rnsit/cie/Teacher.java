package com.rnsit.cie;

/**
 * Teacher user inheriting from User.
 */
public class Teacher extends User {

    private String assignedSubjectCode;

    public Teacher(String userId, String name, String assignedSubjectCode) {
        super(userId, name, "TEACHER");
        this.assignedSubjectCode = assignedSubjectCode;
    }

    public String getAssignedSubjectCode() { return assignedSubjectCode; }
    public void setAssignedSubjectCode(String code) { this.assignedSubjectCode = code; }

    @Override
    public String getRoleDescription() {
        return "Teacher: " + getName() + " [Subject: " + assignedSubjectCode + "]";
    }
}
