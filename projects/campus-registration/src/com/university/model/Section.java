package com.university.model;

import java.util.ArrayList;
import java.util.List;

public class Section implements Schedulable {
	private String id;
	private Course course;
	private Instructor instructor;
	private int capacity;
	private List<TimeSlot> schedule;
	private List<Enrollment> roster = new ArrayList<>();

	public Section(String id, Course course, Instructor instructor, int capacity, List<TimeSlot> schedule) {
		this.id = id;
		this.course = course;
		this.instructor = instructor;
		this.capacity = capacity;
		this.schedule = schedule;
	}

	@Override
	public List<TimeSlot> getMeetingTimes() {
		return schedule;
	}

	/**
	 * Checks if the section has reached its maximum capacity.
	 *
	 * @return true if enrolled count equals or exceeds capacity, false otherwise.
	 */
	public boolean isFull() {
		return roster.size() >= capacity;
	}

	public void addEnrollment(Enrollment enrollment) {
		roster.add(enrollment);
	}

	public String getId() {
		return id;
	}

	public Course getCourse() {
		return course;
	}

	public Instructor getInstructor() {
		return instructor;
	}

	public int getCapacity() {
		return capacity;
	}

	public List<TimeSlot> getSchedule() {
		return schedule;
	}

	public List<Enrollment> getRoster() {
		return roster;
	}

	public int getEnrolledCount() {
		return roster.size();
	}
}
