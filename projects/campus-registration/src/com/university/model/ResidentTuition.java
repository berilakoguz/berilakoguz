package com.university.model;

public class ResidentTuition implements TuitionStrategy {
	@Override
	public double calculateTuition(int totalCredits) {
		return totalCredits * 500.0;
	}

	@Override
	public String toString() {
		return "Resident (Standard Rate)";
	}
}
