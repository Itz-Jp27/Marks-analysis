package com.rnsit.cie;

/**
 * Encapsulates student attendance percentage with validation.
 */
public class Attendance {

    private double percentage;

    public Attendance(double percentage) throws InvalidMarksException {
        setPercentage(percentage);
    }

    public double getPercentage() { return percentage; }

    public void setPercentage(double percentage) throws InvalidMarksException {
        if (percentage < 0 || percentage > 100) {
            throw new InvalidMarksException("Attendance must be between 0% and 100%.");
        }
        this.percentage = percentage;
    }
}
