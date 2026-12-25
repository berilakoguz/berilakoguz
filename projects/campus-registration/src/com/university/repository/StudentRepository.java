package com.university.repository;

import com.university.model.Student;

public class StudentRepository extends InMemoryRepository<Student, String> {
	@Override
	protected String getId(Student entity) {
		return entity.getId();
	}
}
