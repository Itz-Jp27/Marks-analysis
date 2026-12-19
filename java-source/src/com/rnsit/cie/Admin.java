package com.rnsit.cie;

/**
 * Admin user inheriting from User.
 */
public class Admin extends User {

    private final String department;

    public Admin(String userId, String name, String department) {
        super(userId, name, "ADMIN");
        this.department = department;
    }

    public String getDepartment() { return department; }

    @Override
    public String getRoleDescription() {
        return "Admin: " + getName() + " (" + department + " Academic Cell)";
    }
}
