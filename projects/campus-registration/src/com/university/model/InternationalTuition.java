package com.university.model;

/**
 * Concrete implementation of TuitionStrategy for International students.
 * Applies a higher rate per credit compared to residents.
 */
public class InternationalTuition implements TuitionStrategy {
	@Override
	public double calculateTuition(int totalCredits) {
		return totalCredits * 1000.0;
	}

	@Override
	public String toString() {
		return "International (Double Rate)";
	}
}
