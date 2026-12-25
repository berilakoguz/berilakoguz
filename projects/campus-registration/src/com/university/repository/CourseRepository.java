package com.university.repository;

import com.university.model.Course;

public class CourseRepository extends InMemoryRepository<Course, String> {
	@Override
	protected String getId(Course entity) {
		return entity.getCode();
	}
}
