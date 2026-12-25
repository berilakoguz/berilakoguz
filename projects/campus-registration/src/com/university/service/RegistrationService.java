package com.university.service;

import com.university.model.Enrollment;
import com.university.model.Grade;
import com.university.model.Section;
import com.university.model.Student;
import com.university.model.TimeSlot;
import com.university.repository.Repository;
import com.university.util.Result;

public class RegistrationService {
	private final Repository<Student, String> studentRepo;
	private final Repository<Section, String> sectionRepo;

	/**
	 * 
	 * @param sRepo
	 * @param secRepo
	 */
	public RegistrationService(Repository<Student, String> sRepo, Repository<Section, String> secRepo) {
		this.studentRepo = sRepo;
		this.sectionRepo = secRepo;
	}

	/**
	 * Enrolls a student into a course section. Performs checks for capacity,
	 * prerequisites, and schedule conflicts. * @param studentId The unique ID of
	 * the student.
	 * 
	 * @param sectionId       The unique ID of the section.
	 * @param isAdminOverride If true, bypasses capacity and prerequisite checks.
	 * @return A Result object containing a success message or an error description.
	 */
	public Result<String> enroll(String studentId, String sectionId, boolean isAdminOverride) {
		Student student = studentRepo.findById(studentId).orElse(null);
		Section section = sectionRepo.findById(sectionId).orElse(null);

		if (student == null)
			return Result.fail("Student not found with ID: " + studentId);
		if (section == null)
			return Result.fail("Section not found with ID: " + sectionId);

		if (!isAdminOverride) {
			if (section.getEnrolledCount() >= section.getCapacity()) {
				return Result.fail("Registration failed: Section is full.");
			}
		}

		if (!isAdminOverride) {
			for (String prereqCode : section.getCourse().getPrerequisites()) {
				if (!student.hasPassed(prereqCode)) {
					return Result.fail("Prerequisites not met. Missing course: " + prereqCode);
				}
			}
		}

		for (Enrollment existing : student.getEnrollments()) {
			if (checkConflict(existing.getSection(), section)) {
				return Result.fail("Schedule conflict with existing section: " + existing.getSection().getId());
			}
		}

		Enrollment newEnrollment = new Enrollment(student, section);
		student.getEnrollments().add(newEnrollment);
		section.addEnrollment(newEnrollment);

		String msg = isAdminOverride ? "Registered with ADMIN OVERRIDE." : "Successfully registered for " + sectionId;
		return Result.ok(msg);
	}

	/**
	 * Drops a student from a section. Removes the student from the section's roster
	 * and updates the student's schedule. * @param studentId The ID of the student.
	 * 
	 * @param sectionId The ID of the section to be dropped.
	 * @return Result indicating success or failure.
	 */
	public Result<String> drop(String studentId, String sectionId) {
		Student student = studentRepo.findById(studentId).orElse(null);
		Section section = sectionRepo.findById(sectionId).orElse(null);

		if (student == null || section == null)
			return Result.fail("Student or Section not found.");

		Enrollment enrollmentToRemove = null;
		for (Enrollment e : student.getEnrollments()) {
			if (e.getSection().getId().equals(sectionId)) {
				enrollmentToRemove = e;
				break;
			}
		}

		if (enrollmentToRemove == null) {
			return Result.fail("You are not registered for this section.");
		}

		student.getEnrollments().remove(enrollmentToRemove);
		section.getRoster().remove(enrollmentToRemove);

		return Result.ok("Successfully dropped section: " + sectionId);
	}

	/**
	 * Assigns a grade to a student for a specific section. Validates that the
	 * requester is the assigned instructor and the student is enrolled. Updates
	 * both the current enrollment record and the student's transcript.
	 *
	 * @param instructorId The ID of the instructor attempting to assign the grade.
	 * @param sectionId    The ID of the section.
	 * @param studentId    The ID of the student receiving the grade.
	 * @param gradeStr     The grade letter (e.g., "A", "B", "F", "I", "W").
	 * @return A Result object indicating success or an error message (e.g.,
	 *         unauthorized access).
	 */
	public Result<String> assignGrade(String instructorId, String sectionId, String studentId, String gradeStr) {
		Section section = sectionRepo.findById(sectionId).orElse(null);
		if (section == null)
			return Result.fail("Section not found");

		if (!section.getInstructor().getId().equals(instructorId)) {
			return Result.fail("Not authorized. You are not the instructor of this section.");
		}

		Enrollment target = null;
		for (Enrollment e : section.getRoster()) {
			if (e.getStudent().getId().equals(studentId)) {
				target = e;
				break;
			}
		}
		if (target == null)
			return Result.fail("Student is not enrolled in this section.");

		try {
			Grade g = Grade.valueOf(gradeStr.toUpperCase());
			target.setGrade(gradeStr.toUpperCase());
			target.getStudent().addTranscriptEntry(section.getCourse(), "Current Term", g);

			return Result.ok("Grade assigned: " + g);

		} catch (IllegalArgumentException e) {
			return Result.fail("Invalid Grade. Use: A, B, C, D, F, I, W");
		}
	}

	/**
	 * Checks if two sections have overlapping schedules. A conflict occurs if they
	 * meet on the same day and their time intervals overlap. Logic: (StartA < EndB)
	 * and (StartB < EndA).
	 *
	 * @param s1 The first section.
	 * @param s2 The second section.
	 * @return true if there is a conflict, false otherwise.
	 */
	private boolean checkConflict(Section s1, Section s2) {
		for (TimeSlot t1 : s1.getSchedule()) {
			for (TimeSlot t2 : s2.getSchedule()) {
				if (t1.getDay() == t2.getDay()) {
					if (t1.getStart() < t2.getEnd() && t2.getStart() < t1.getEnd()) {
						return true;
					}
				}
			}
		}
		return false;
	}
}
