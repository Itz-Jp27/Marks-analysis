package com.rnsit.cie;

/**
 * Student user inheriting from User.
 */
public class Student extends User {

    private final String usn;
    private final int semester;
    private final String section;

    public Student(String userId, String name, String usn, int semester, String section) {
        super(userId, name, "STUDENT");
        this.usn = usn;
        this.semester = semester;
        this.section = section;
    }

    public String getUsn() { return usn; }
    public int getSemester() { return semester; }
    public String getSection() { return section; }

    @Override
    public String getRoleDescription() {
        return "Student: " + getName() + " | USN: " + usn + " (Sem " + semester + ", Sec " + section + ")";
    }
}
