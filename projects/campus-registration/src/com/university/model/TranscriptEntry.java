package com.university.model;

public class TranscriptEntry {
	private Student student;
	private Course course;
	private String term;
	private Grade grade;

	public TranscriptEntry(Student student, Course course, String term, Grade grade) {
		this.student = student;
		this.course = course;
		this.term = term;
		this.grade = grade;
	}

	public Course getCourse() {
		return course;
	}

	public String getTerm() {
		return term;
	}

	public Grade getGrade() {
		return grade;
	}
}
