package com.university.model;

/**
 * Represents the possible grades a student can receive in a course. Each grade
 * is associated with a numeric point value (4.0 scale) used for GPA
 * calculation. Special grades: 'I' (Incomplete) and 'W' (Withdraw) have 0.0
 * points but are handled differently in GPA logic.
 */
public enum Grade {
	A(4.0), B(3.0), C(2.0), D(1.0), F(0.0), I(0.0), W(0.0);

	private final double points;

	Grade(double points) {
		this.points = points;
	}

	public double getPoints() {
		return points;
	}
}
