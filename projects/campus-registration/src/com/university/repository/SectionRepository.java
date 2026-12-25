package com.university.repository;

import com.university.model.Section;

public class SectionRepository extends InMemoryRepository<Section, String> {
	@Override
	protected String getId(Section entity) {
		return entity.getId();
	}
}
