package com.university.repository;

import com.university.model.Instructor;

public class InstructorRepository extends InMemoryRepository<Instructor, String> {
	@Override
	protected String getId(Instructor entity) {
		return entity.getId();
	}
}
