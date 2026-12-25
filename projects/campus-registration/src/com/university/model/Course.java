package com.university.model;

import java.util.ArrayList;
import java.util.List;

/**
 * Represents a specific course offered by the university. Contains metadata
 * such as the course code, title, credits, and prerequisite requirements. Note:
 * A Course is a template; specific offerings are handled by the {@link Section}
 * class.
 */
public class Course {
	private String code;
	private String title;
	private int credits;

	private List<String> prerequisites;

	public Course(String code, String title, int credits) {
		this.code = code;
		this.title = title;
		this.credits = credits;
		this.prerequisites = new ArrayList<>();
	}

	/**
	 * Adds a prerequisite course code to this course. A student must pass the
	 * prerequisite course before enrolling in this one.
	 *
	 * @param courseCode The code of the required course (e.g., "CS101").
	 */
	public void addPrerequisite(String courseCode) {
		prerequisites.add(courseCode);
	}

	public String getCode() {
		return code;
	}

	public String getTitle() {
		return title;
	}

	public int getCredits() {
		return credits;
	}

	public List<String> getPrerequisites() {
		return prerequisites;
	}
}
