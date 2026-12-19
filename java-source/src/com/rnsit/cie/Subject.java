package com.rnsit.cie;

/**
 * Represents an academic subject.
 */
public class Subject {

    private final String code;
    private final String name;
    private final int semester;

    public Subject(String code, String name, int semester) {
        this.code = code;
        this.name = name;
        this.semester = semester;
    }

    public String getCode() { return code; }
    public String getName() { return name; }
    public int getSemester() { return semester; }
}
