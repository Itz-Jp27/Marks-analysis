package com.rnsit.cie;

/**
 * Abstract base class for Admin, Teacher, and Student.
 * Demonstrates Abstraction, Encapsulation, Constructors, and Inheritance.
 */
public abstract class User {

    private String userId;
    private String name;
    private String role;

    public User(String userId, String name, String role) {
        this.userId = userId;
        this.name = name;
        this.role = role;
    }

    public String getUserId() { return userId; }
    public String getName() { return name; }
    public String getRole() { return role; }

    public void setName(String name) { this.name = name; }

    // Abstract method overridden by subclasses (Runtime Polymorphism)
    public abstract String getRoleDescription();
}
