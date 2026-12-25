package com.university.ui;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Scanner;

import com.university.model.Admin;
import com.university.model.Course;
import com.university.model.Day;
import com.university.model.Enrollment;
import com.university.model.Grade;
import com.university.model.Instructor;
import com.university.model.InternationalTuition;
import com.university.model.Section;
import com.university.model.Student;
import com.university.model.TimeSlot;
import com.university.model.TranscriptEntry;
import com.university.repository.AdminRepository;
import com.university.repository.CourseRepository;
import com.university.repository.InstructorRepository;
import com.university.repository.SectionRepository;
import com.university.repository.StudentRepository;
import com.university.service.RegistrationService;
import com.university.util.Result;

public class Main {

	private static final StudentRepository studentRepo = new StudentRepository();
	private static final InstructorRepository instructorRepo = new InstructorRepository();
	private static final AdminRepository adminRepo = new AdminRepository();

	private static final CourseRepository courseRepo = new CourseRepository();
	private static final SectionRepository sectionRepo = new SectionRepository();

	private static final RegistrationService regService = new RegistrationService(studentRepo, sectionRepo);

	private static final Scanner scanner = new Scanner(System.in);

	public static void main(String[] args) {
		loadSampleData();

		while (true) {
			System.out.println("\n=== UNIVERSITY REGISTRATION SYSTEM ===");
			System.out.println("1. Student Login");
			System.out.println("2. Instructor Login");
			System.out.println("3. Admin Login");
			System.out.println("4. Exit");
			System.out.print("Select Role: ");
			String roleChoice = scanner.nextLine();

			if (roleChoice.equals("4")) {
				System.out.println("Exiting system. Goodbye!");
				break;
			}

			System.out.print("Enter ID: ");
			String id = scanner.nextLine();

			switch (roleChoice) {
			case "1":
				loginAsStudent(id);
				break;
			case "2":
				loginAsInstructor(id);
				break;
			case "3":
				loginAsAdmin(id);
				break;
			default:
				System.out.println("Invalid selection. Please try again.");
			}
		}
		scanner.close();
	}

	// ==========================================
	// STUDENT MENU
	// ==========================================
	private static void loginAsStudent(String id) {
		Student student = studentRepo.findById(id).orElse(null);
		if (student == null) {
			System.out.println("Error: Student not found.");
			return;
		}

		System.out.println("\n--- Welcome ---");
		student.displayProfile();

		boolean loggedIn = true;
		while (loggedIn) {
			System.out.println("\n--- STUDENT DASHBOARD ---");
			System.out.println("1. Search / List Sections");
			System.out.println("2. Register (Enroll)");
			System.out.println("3. Drop Section");
			System.out.println("4. View Schedule");
			System.out.println("5. View Transcript & GPA (Degree Progress)");
			System.out.println("6. View Tuition Bill (Extra Credit)");
			System.out.println("7. Logout");
			System.out.print("Action: ");
			String choice = scanner.nextLine();

			switch (choice) {
			case "1":
				listSections();
				break;
			case "2":
				System.out.print("Enter Section ID (e.g., F25-CS101-01): ");
				String secId = scanner.nextLine();

				Result<String> res = regService.enroll(id, secId, false);
				System.out.println(res.isOk() ? "SUCCESS: " + res.getValue() : "FAILED: " + res.getError());
				break;
			case "3":
				System.out.print("Enter Section ID to DROP: ");
				String dropId = scanner.nextLine();
				Result<String> dropRes = regService.drop(id, dropId);
				System.out.println(dropRes.isOk() ? "SUCCESS: " + dropRes.getValue() : "FAILED: " + dropRes.getError());
				break;
			case "4":
				System.out.println("\n--- Your Schedule ---");
				if (student.getEnrollments().isEmpty()) {
					System.out.println("No registered courses.");
				} else {
					for (Enrollment e : student.getEnrollments()) {
						System.out.println("- " + e.getSection().getId() + " | " + e.getSection().getCourse().getTitle()
								+ " | " + e.getSection().getSchedule());
					}
				}
				break;
			case "5":
				System.out.println("\n--- Unofficial Transcript ---");
				if (student.getTranscript().isEmpty()) {
					System.out.println("No past records found.");
				} else {
					for (TranscriptEntry t : student.getTranscript()) {
						System.out.printf("%-10s | Term: %-10s | Grade: %s (%.1f)%n", t.getCourse().getCode(),
								t.getTerm(), t.getGrade(), t.getGrade().getPoints());
					}
					System.out.println("--------------------------------------------------");
					System.out.printf("Current GPA: %.2f%n", student.calculateGPA());

					System.out.printf("Credits Earned: %d / 20 (Sample Req)%n", student.getTotalCreditsEarned());
					System.out.printf("Degree Progress: %% %.1f Completed%n", student.getDegreeProgress());

					System.out.print("Progress: [");
					int bars = (int) (student.getDegreeProgress() / 10);
					for (int i = 0; i < 10; i++)
						System.out.print(i < bars ? "#" : "-");
					System.out.println("]");
				}
				break;
			case "6":

				System.out.println("\n--- Tuition Bill ---");
				double debt = student.getTuitionFee();
				System.out.printf("Total Tuition Due: $%.2f%n", debt);
				System.out.println("(Calculation based on Student Residency Strategy)");
				break;
			case "7":
				loggedIn = false;
				break;
			default:
				System.out.println("Invalid option.");
			}
		}
	}

	// ==========================================
	// INSTRUCTOR MENU
	// ==========================================
	private static void loginAsInstructor(String id) {
		Instructor instructor = instructorRepo.findById(id).orElse(null);
		if (instructor == null) {
			System.out.println("Error: Instructor not found.");
			return;
		}
		instructor.displayProfile();

		boolean loggedIn = true;
		while (loggedIn) {
			System.out.println("\n--- INSTRUCTOR DASHBOARD ---");
			System.out.println("1. View My Sections");
			System.out.println("2. View Class Roster");
			System.out.println("3. Assign Grade");
			System.out.println("4. Logout");
			System.out.print("Action: ");
			String choice = scanner.nextLine();

			switch (choice) {
			case "1":
				System.out.println("\n--- Your Sections ---");
				boolean found = false;
				for (Section s : sectionRepo.findAll()) {
					if (s.getInstructor().getId().equals(instructor.getId())) {
						System.out.println("- " + s.getId() + " (" + s.getCourse().getTitle() + ")");
						found = true;
					}
				}
				if (!found)
					System.out.println("You have no assigned sections.");
				break;

			case "2":
				System.out.print("Enter Section ID: ");
				String secId = scanner.nextLine();
				Section s = sectionRepo.findById(secId).orElse(null);

				if (s != null && s.getInstructor().getId().equals(instructor.getId())) {
					System.out.println("\n--- Class Roster for " + secId + " ---");
					if (s.getRoster().isEmpty())
						System.out.println("No students enrolled.");
					for (Enrollment e : s.getRoster()) {
						// Grade null ise "-" yaz
						String grade = (e.getGrade() == null) ? "-" : e.getGrade().toString();
						System.out.printf("ID: %-5s | Name: %-15s | Grade: %s%n", e.getStudent().getId(),
								e.getStudent().getName(), grade);
					}
				} else {
					System.out.println("Access Denied: Section not found or not assigned to you.");
				}
				break;

			case "3":
				System.out.print("Enter Section ID: ");
				String sId = scanner.nextLine();
				System.out.print("Enter Student ID: ");
				String stId = scanner.nextLine();
				System.out.print("Enter Grade (A, B, C, D, F, I, W): ");
				String grd = scanner.nextLine();

				Result<String> gradeRes = regService.assignGrade(id, sId, stId, grd);
				System.out.println(
						gradeRes.isOk() ? "SUCCESS: " + gradeRes.getValue() : "FAILED: " + gradeRes.getError());
				break;

			case "4":
				loggedIn = false;
				break;
			default:
				System.out.println("Invalid option.");
			}
		}
	}

	// ==========================================
	// ADMIN MENU
	// ==========================================
	private static void loginAsAdmin(String id) {
		Admin admin = adminRepo.findById(id).orElse(null);
		if (admin == null) {
			System.out.println("Error: Admin not found.");
			return;
		}
		admin.displayProfile();

		boolean loggedIn = true;
		while (loggedIn) {
			System.out.println("\n--- ADMIN DASHBOARD ---");
			System.out.println("1. Create New Course");
			System.out.println("2. Create New Section");
			System.out.println("3. Register Student (OVERRIDE)");
			System.out.println("4. List All Courses");
			System.out.println("5. Logout");
			System.out.print("Action: ");
			String choice = scanner.nextLine();

			switch (choice) {
			case "1":
				System.out.print("Enter Course Code (e.g., PHYS101): ");
				String code = scanner.nextLine();
				System.out.print("Enter Title: ");
				String title = scanner.nextLine();
				System.out.print("Enter Credits: ");
				try {
					int credits = Integer.parseInt(scanner.nextLine());
					courseRepo.save(new Course(code, title, credits));
					System.out.println("Course Created Successfully!");
				} catch (NumberFormatException e) {
					System.out.println("Invalid number for credits.");
				}
				break;

			case "2":
				System.out.print("Enter Course Code: ");
				String cCode = scanner.nextLine();
				Course course = courseRepo.findById(cCode).orElse(null);
				if (course == null) {
					System.out.println("Course not found!");
					break;
				}

				System.out.print("Enter Instructor ID: ");
				String iId = scanner.nextLine();
				Instructor inst = instructorRepo.findById(iId).orElse(null);
				if (inst == null) {
					System.out.println("Instructor not found!");
					break;
				}

				System.out.print("Enter New Section ID (e.g., F25-CS101-03): ");
				String newSecId = scanner.nextLine();
				System.out.print("Enter Capacity: ");
				int cap = Integer.parseInt(scanner.nextLine());

				System.out.println("--- Schedule Setup ---");
				System.out.print("Enter Day (MONDAY, TUESDAY...): ");
				String dayStr = scanner.nextLine().toUpperCase();
				System.out.print("Enter Start Time (e.g. 900): ");
				int start = Integer.parseInt(scanner.nextLine());
				System.out.print("Enter End Time (e.g. 1030): ");
				int end = Integer.parseInt(scanner.nextLine());
				System.out.print("Enter Room (e.g. Z-23): ");
				String room = scanner.nextLine();

				try {
					Day day = Day.valueOf(dayStr);
					TimeSlot ts = new TimeSlot(day, start, end, room);
					Section newSection = new Section(newSecId, course, inst, cap, Arrays.asList(ts));
					sectionRepo.save(newSection);
					System.out.println("Section Created Successfully!");
				} catch (IllegalArgumentException e) {
					System.out.println("Error: Invalid Day format.");
				}
				break;

			case "3":
				System.out.println("--- ADMIN OVERRIDE REGISTRATION ---");
				System.out.print("Student ID: ");
				String sId = scanner.nextLine();
				System.out.print("Section ID: ");
				String sectId = scanner.nextLine();

				Result<String> res = regService.enroll(sId, sectId, true);
				System.out.println(res.isOk() ? "OVERRIDE SUCCESS: " + res.getValue() : "ERROR: " + res.getError());
				break;

			case "4":
				System.out.println("\n--- All Courses ---");
				for (Course c : courseRepo.findAll()) {
					System.out.println(c.getCode() + " - " + c.getTitle() + " (" + c.getCredits() + " credits)");
				}
				break;

			case "5":
				loggedIn = false;
				break;
			default:
				System.out.println("Invalid option.");
			}
		}
	}

	// ==========================================
	// HELPER METHODS
	// ==========================================

	private static void listSections() {
		System.out.println("\n--- Search / List Sections ---");
		System.out.println("1. List All");
		System.out.println("2. Search by Course Code");
		System.out.println("3. Search by Instructor Name");
		System.out.println("4. Search by Course Title");
		System.out.print("Selection: ");
		String choice = scanner.nextLine();

		List<Section> results = new ArrayList<>();
		List<Section> allSections = sectionRepo.findAll();

		switch (choice) {
		case "2":
			System.out.print("Enter Code (e.g. CS101): ");
			String qCode = scanner.nextLine().toUpperCase();
			for (Section s : allSections)
				if (s.getCourse().getCode().contains(qCode))
					results.add(s);
			break;
		case "3":
			System.out.print("Enter Instructor Name: ");
			String qName = scanner.nextLine().toLowerCase();
			for (Section s : allSections)
				if (s.getInstructor().getName().toLowerCase().contains(qName))
					results.add(s);
			break;
		case "4":
			System.out.print("Enter Title Keyword: ");
			String qTitle = scanner.nextLine().toLowerCase();
			for (Section s : allSections)
				if (s.getCourse().getTitle().toLowerCase().contains(qTitle))
					results.add(s);
			break;
		default:
			results = allSections;
			break;
		}

		if (results.isEmpty()) {
			System.out.println("No sections found matching criteria.");
		} else {
			System.out.printf("%-15s | %-25s | %-10s | %s%n", "ID", "Course Title", "Capacity", "Schedule");
			System.out.println(
					"------------------------------------------------------------------------------------------------");
			for (Section s : results) {
				System.out.printf("%-15s | %-25s | %d/%d      | %s%n", s.getId(), s.getCourse().getTitle(),
						s.getEnrolledCount(), s.getCapacity(), s.getSchedule());
			}
		}
	}

	private static void loadSampleData() {
		System.out.println("Loading sample data...");

		Admin admin = new Admin("A1", "Super Admin", "admin@example.com");
		adminRepo.save(admin);

		Instructor i1 = new Instructor("I1", "Dr. Alan Turing", "turing@example.com", "Computer Science");
		Instructor i2 = new Instructor("I2", "Dr. Marie Curie", "curie@example.com", "Physics");
		Instructor i3 = new Instructor("I3", "Dr. Isaac Newton", "newton@example.com", "Mathematics");

		instructorRepo.save(i1);
		instructorRepo.save(i2);
		instructorRepo.save(i3);

		Course c1 = new Course("CS101", "Intro to Programming", 3);
		Course c2 = new Course("CS102", "Data Structures", 3);
		c2.addPrerequisite("CS101");
		Course c3 = new Course("CS201", "Algorithms", 4);
		c3.addPrerequisite("CS102");
		Course c4 = new Course("MATH101", "Calculus I", 4);
		Course c5 = new Course("MATH102", "Calculus II", 4);
		c5.addPrerequisite("MATH101");
		Course c6 = new Course("PHYS101", "General Physics", 3);

		courseRepo.save(c1);
		courseRepo.save(c2);
		courseRepo.save(c3);
		courseRepo.save(c4);
		courseRepo.save(c5);
		courseRepo.save(c6);

		// Fall Sections
		sectionRepo.save(
				new Section("F25-CS101-01", c1, i1, 30, Arrays.asList(new TimeSlot(Day.MONDAY, 900, 1030, "Z-01"))));
		sectionRepo.save(
				new Section("F25-CS101-02", c1, i1, 30, Arrays.asList(new TimeSlot(Day.MONDAY, 1100, 1230, "Z-01"))));
		sectionRepo.save(new Section("F25-MATH101-01", c4, i3, 40,
				Arrays.asList(new TimeSlot(Day.TUESDAY, 900, 1100, "Amfi-1"))));
		sectionRepo.save(new Section("F25-PHYS101-01", c6, i2, 35,
				Arrays.asList(new TimeSlot(Day.WEDNESDAY, 1400, 1600, "Lab-Phy"))));

		// Spring Sections
		sectionRepo.save(
				new Section("S26-CS102-01", c2, i1, 25, Arrays.asList(new TimeSlot(Day.TUESDAY, 1300, 1430, "Z-05"))));
		sectionRepo.save(
				new Section("S26-CS102-02", c2, i1, 25, Arrays.asList(new TimeSlot(Day.THURSDAY, 1300, 1430, "Z-05"))));
		sectionRepo.save(
				new Section("S26-CS201-01", c3, i1, 20, Arrays.asList(new TimeSlot(Day.FRIDAY, 900, 1200, "Z-10"))));
		sectionRepo.save(new Section("S26-MATH102-01", c5, i3, 40,
				Arrays.asList(new TimeSlot(Day.WEDNESDAY, 900, 1100, "Amfi-1"))));
		sectionRepo.save(new Section("S26-MATH102-02", c5, i3, 40,
				Arrays.asList(new TimeSlot(Day.FRIDAY, 1400, 1600, "Amfi-1"))));

		Section fullSection = new Section("F25-FULL-01", c6, i2, 1,
				Arrays.asList(new TimeSlot(Day.MONDAY, 800, 900, "TinyRoom")));
		sectionRepo.save(fullSection);

		Student s1 = new Student("S1", "Alice Demo", "alice@example.com", "CS");
		s1.addTranscriptEntry(c1, "Fall 2024", Grade.A);
		s1.addTranscriptEntry(c4, "Fall 2024", Grade.B);

		Student s2 = new Student("S2", "Bob Freshman", "bob@example.com", "EE");

		s2.setTuitionStrategy(new InternationalTuition());

		Student s3 = new Student("S3", "Charlie Fail", "charlie@example.com", "CS");
		s3.addTranscriptEntry(c1, "Fall 2024", Grade.F);

		Student s4 = new Student("S4", "Diana Senior", "diana@example.com", "Math");
		s4.addTranscriptEntry(c1, "Fall 2023", Grade.A);
		s4.addTranscriptEntry(c2, "Spring 2024", Grade.A);

		Student s5 = new Student("S5", "Evan Conflict", "evan@example.com", "Physics");
		Student s6 = new Student("S6", "Frank Filler", "frank@example.com", "Art");

		studentRepo.save(s1);
		studentRepo.save(s2);
		studentRepo.save(s3);
		studentRepo.save(s4);
		studentRepo.save(s5);
		studentRepo.save(s6);

		Enrollment e = new Enrollment(s6, fullSection);
		fullSection.addEnrollment(e);
		s6.getEnrollments().add(e);

		System.out.println("System Ready: 6 Courses, 10 Sections, 6 Students loaded.");
	}
}
