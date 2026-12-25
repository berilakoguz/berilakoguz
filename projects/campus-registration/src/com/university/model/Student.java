package com.university.model;

import java.util.ArrayList;
import java.util.List;

public class Student extends Person {

	private String major;
	private List<TranscriptEntry> transcript = new ArrayList<>();
	private List<Enrollment> currentEnrollments = new ArrayList<>();
	private TuitionStrategy tuitionStrategy;

	public Student(String id, String name, String email, String major) {
		super(id, name, email);
		this.major = major;
		this.tuitionStrategy = new ResidentTuition();
	}

	@Override
	public String getRole() {
		return "STUDENT";
	}

	@Override
	public void displayProfile() {
		System.out.printf("Student Profile: %s (%s) | Major: %s | GPA: %.2f%n", getName(), getId(), major,
				calculateGPA());
	}

	public String getMajor() {
		return major;
	}

	public List<Enrollment> getEnrollments() {
		return currentEnrollments;
	}

	public List<TranscriptEntry> getTranscript() {
		return transcript;
	}

	public void setTuitionStrategy(TuitionStrategy strategy) {
		this.tuitionStrategy = strategy;
	}

	public void addTranscriptEntry(Course course, String term, Grade grade) {
		transcript.add(new TranscriptEntry(this, course, term, grade));
	}

	/**
	 * Calculates the student's Grade Point Average (GPA) based on the transcript.
	 * Formula: Sum(GradePoints * Credits) / TotalCredits. Note: Grades 'I'
	 * (Incomplete) and 'W' (Withdraw) are excluded from the calculation.
	 *
	 * @return The calculated GPA as a double, or 0.0 if no courses are completed.
	 */
	public double calculateGPA() {
		if (transcript.isEmpty())
			return 0.0;

		double totalPoints = 0.0;
		int totalCredits = 0;

		for (TranscriptEntry entry : transcript) {
			Grade g = entry.getGrade();

			if (g == Grade.I || g == Grade.W)
				continue;

			double points = g.getPoints();
			int credits = entry.getCourse().getCredits();

			totalPoints += (points * credits);
			totalCredits += credits;
		}

		if (totalCredits == 0)
			return 0.0;
		return totalPoints / totalCredits;
	}

	/**
	 * Checks if the student has successfully passed a specific course. Used
	 * primarily for prerequisite validation.
	 *
	 * @param courseCode The code of the course (e.g., "CS101").
	 * @return true if the student has a grade other than F, I, or W; false
	 *         otherwise.
	 */
	public boolean hasPassed(String courseCode) {
		for (TranscriptEntry entry : transcript) {
			if (entry.getCourse().getCode().equals(courseCode)) {
				Grade g = entry.getGrade();
				if (g != Grade.F && g != Grade.I && g != Grade.W) {
					return true;
				}
			}
		}
		return false;
	}

	public int getTotalCreditsEarned() {
		int total = 0;
		for (TranscriptEntry entry : transcript) {
			if (entry.getGrade().getPoints() > 0) {
				total += entry.getCourse().getCredits();
			}
		}
		return total;
	}

	/**
	 * Calculates the percentage of degree requirements completed. Based on a sample
	 * requirement of 20 credits for graduation.
	 *
	 * @return A percentage value between 0.0 and 100.0.
	 */
	public double getDegreeProgress() {
		int requiredCredits = 20;
		int earned = getTotalCreditsEarned();

		double percentage = ((double) earned / requiredCredits) * 100.0;
		return Math.min(100.0, percentage);
	}

	public double getTuitionFee() {
		int currentCredits = 0;
		for (Enrollment e : currentEnrollments) {
			currentCredits += e.getSection().getCourse().getCredits();
		}
		return tuitionStrategy.calculateTuition(currentCredits);
	}
}
