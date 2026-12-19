package com.rnsit.cie;

/**
 * Custom exception thrown when IA marks, assignment marks, or attendance are out of range.
 * Demonstrates Exception Handling.
 */
public class InvalidMarksException extends Exception {

    private static final long serialVersionUID = 1L;

    public InvalidMarksException(String message) {
        super(message);
    }
}
