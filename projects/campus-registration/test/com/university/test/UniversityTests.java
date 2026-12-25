package com.university.test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import java.util.Arrays;
import java.util.Optional;

import org.junit.Before;
import org.junit.Test;

import com.university.model.Course;
import com.university.model.Day;
import com.university.model.Grade;
import com.university.model.Instructor;
import com.university.model.Section;
import com.university.model.Student;
import com.university.model.TimeSlot;
import com.university.repository.SectionRepository;
import com.university.repository.StudentRepository;
import com.university.service.RegistrationService;
import com.university.util.Result;

public class UniversityTests {

	private StudentRepository studentRepo;
	private SectionRepository sectionRepo;
	private RegistrationService regService;

	private Course c1, c2;
	private Section sec1, sec2;
	private Student s1;

	// This method runs BEFORE each test to reset the environment
	@Before
	public void setUp() {
		studentRepo = new StudentRepository();
		sectionRepo = new SectionRepository();
		regService = new RegistrationService(studentRepo, sectionRepo);

		// Create Courses
		c1 = new Course("CS101", "Intro to Java", 3);
		c2 = new Course("CS102", "Data Structures", 3);
		c2.addPrerequisite("CS101"); // CS102 requires CS101

		Instructor inst = new Instructor("I1", "Dr. Test", "test@example.com", "CS");

		// Schedule 1: Monday 10:00 - 12:00
		TimeSlot t1 = new TimeSlot(Day.MONDAY, 1000, 1200, "Z-01");

		// Schedule 2: Monday 11:00 - 13:00 (Overlaps with t1)
		TimeSlot t2 = new TimeSlot(Day.MONDAY, 1100, 1300, "Z-02");

		// Create Sections
		sec1 = new Section("SEC1", c1, inst, 2, Arrays.asList(t1)); // Capacity: 2
		sec2 = new Section("SEC2", c2, inst, 20, Arrays.asList(t2));

		sectionRepo.save(sec1);
		sectionRepo.save(sec2);

		// Create Student
		s1 = new Student("S1", "Alice Student", "alice@example.com", "CS");
		studentRepo.save(s1);
	}

	// --- TEST 1: Successful Enrollment ---
	@Test
	public void testSuccessfulEnrollment() {
		Result<String> result = regService.enroll("S1", "SEC1", false);
		assertTrue("Enrollment should be successful", result.isOk());
		assertEquals("Enrolled count should increase", 1, sec1.getEnrolledCount());
	}

	// --- TEST 2: Capacity Check (Fail) ---
	@Test
	public void testCapacityLimit() {
		// Fill the section (Capacity is 2)
		studentRepo.save(new Student("S2", "Bob", "bob@example.com", "CS"));
		studentRepo.save(new Student("S3", "Charlie", "charlie@example.com", "CS"));

		regService.enroll("S2", "SEC1", false);
		regService.enroll("S3", "SEC1", false);

		// Try to enroll S1 into full section
		Result<String> result = regService.enroll("S1", "SEC1", false);

		assertFalse("Should fail when section is full", result.isOk());
		assertTrue(result.getError().contains("full"));
	}

	// --- TEST 3: Capacity Check (Seat Opens after Drop) ---
	@Test
	public void testCapacitySeatOpens() {
		// Fill the section
		studentRepo.save(new Student("S2", "Bob", "bob@example.com", "CS"));
		studentRepo.save(new Student("S3", "Charlie", "charlie@example.com", "CS"));
		regService.enroll("S2", "SEC1", false);
		regService.enroll("S3", "SEC1", false);

		// Drop one student
		regService.drop("S2", "SEC1");
		assertEquals("Count should decrease after drop", 1, sec1.getEnrolledCount());

		// Now S1 tries to enroll -> Should Succeed
		Result<String> result = regService.enroll("S1", "SEC1", false);
		assertTrue("Should succeed after a seat opens", result.isOk());
	}

	// --- TEST 4: Prerequisite Check (Fail) ---
	@Test
	public void testPrereqFail() {
		// S1 has not passed CS101 yet, tries to take CS102 (SEC2)
		Result<String> result = regService.enroll("S1", "SEC2", false);

		assertFalse("Should fail without prerequisites", result.isOk());
		assertTrue(result.getError().contains("Prerequisites not met"));
	}

	// --- TEST 5: Prerequisite Check (Pass) ---
	@Test
	public void testPrereqPass() {
		// S1 passes CS101
		s1.addTranscriptEntry(c1, "Fall 2024", Grade.A);

		// S1 tries to take CS102 -> Should Succeed
		Result<String> result = regService.enroll("S1", "SEC2", false);
		assertTrue("Should succeed when prerequisites are met", result.isOk());
	}

	// --- TEST 6: Admin Override ---
	@Test
	public void testAdminOverridePrereq() {
		// Prerequisites not met, but isAdminOverride is true
		Result<String> result = regService.enroll("S1", "SEC2", true);

		assertTrue("Admin should be able to override rules", result.isOk());
	}

	// --- TEST 7: Schedule Conflict Check ---
	@Test
	public void testScheduleConflict() {
		// Enroll in SEC1 (Mon 10-12)
		regService.enroll("S1", "SEC1", false);

		// Pass prereq to isolate conflict error
		s1.addTranscriptEntry(c1, "Fall", Grade.A);

		// Try to enroll in SEC2 (Mon 11-13) -> Conflict!
		Result<String> result = regService.enroll("S1", "SEC2", false);

		assertFalse("Should fail due to schedule conflict", result.isOk());
		assertTrue(result.getError().contains("Schedule conflict"));
	}

	// --- TEST 8: GPA Calculation ---
	@Test
	public void testGPACalculation() {
		// 3 Credits * 4.0 (A) = 12 points
		s1.addTranscriptEntry(c1, "Fall", Grade.A);
		// 3 Credits * 2.0 (C) = 6 points
		s1.addTranscriptEntry(c2, "Spring", Grade.C);

		// Total: 18 points / 6 credits = 3.0 GPA
		assertEquals(3.0, s1.calculateGPA(), 0.01);
	}

	// --- TEST 9: GPA with Withdraw (W) ---
	@Test
	public void testGPAWithWithdraw() {
		s1.addTranscriptEntry(c1, "Fall", Grade.A); // 4.0
		s1.addTranscriptEntry(c2, "Spring", Grade.W); // Should be ignored

		// GPA should be 4.0 (only A counts)
		assertEquals(4.0, s1.calculateGPA(), 0.01);
	}

	// --- TEST 10: Repository Operations (Persistence Logic) ---
	@Test
	public void testRepositorySaveFindDelete() {
		// 1. Save
		Student temp = new Student("TEMP", "Temp User", "x", "CS");
		studentRepo.save(temp);

		// 2. Find
		Optional<Student> found = studentRepo.findById("TEMP");
		assertTrue(found.isPresent());
		assertEquals("Temp User", found.get().getName());

		// 3. Delete
		studentRepo.deleteById("TEMP");
		Optional<Student> deleted = studentRepo.findById("TEMP");
		assertFalse(deleted.isPresent());
	}

	// --- TEST 11: Assign Grade ---
	@Test
	public void testAssignGrade() {
		regService.enroll("S1", "SEC1", false);

		// Instructor assigns grade B
		regService.assignGrade("I1", "SEC1", "S1", "B");

		// Check transcript
		assertEquals(1, s1.getTranscript().size());
		assertEquals(Grade.B, s1.getTranscript().get(0).getGrade());
	}
}
