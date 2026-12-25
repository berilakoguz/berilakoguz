# Campus Registration

**Joint project by [Beril Akoğuz](https://github.com/berilakoguz) and [Emre Yel](https://github.com/EmreYel141202).**

A console-based university registration system with prerequisite checks, timetable conflict detection, grading and tuition strategies.

## Walk through an enrollment

Choose student login and enter **S1**. Browse the available sections and try registering for a course. Log in as **I1** to explore instructor actions or **A1** for administration. These IDs select demo roles. All data lives in memory and resets between sessions.

[RegistrationService](src/com/university/service/RegistrationService.java) coordinates the enrollment rules. In-memory repositories store students, instructors, courses and sections. The tuition strategy can vary independently of the registration logic.

## Check the business rules

Run **mvn test** with Maven and JDK 17. The [11 JUnit 4 tests](test/com/university/test/UniversityTests.java) cover seat capacity, reopening a seat after a drop, prerequisite overrides, scheduling conflicts, GPA calculations, grade assignment and repository behavior.

## Run with JDK 17 or later

```sh
javac -encoding UTF-8 -d out @sources.txt
java -cp out com.university.ui.Main
```
