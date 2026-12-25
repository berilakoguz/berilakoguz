package com.university.repository;

import com.university.model.Admin;

public class AdminRepository extends InMemoryRepository<Admin, String> {
	@Override
	protected String getId(Admin entity) {
		return entity.getId();
	}
}
