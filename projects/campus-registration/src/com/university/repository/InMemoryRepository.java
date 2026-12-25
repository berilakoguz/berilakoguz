package com.university.repository;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * Abstract base class implementing the Repository pattern using an in-memory
 * HashMap. Designed to simulate database operations (save, find, delete)
 * without an actual DB connection.
 *
 * @param <T>  The type of the entity (e.g., Student, Course).
 * @param <ID> The type of the entity's identifier (e.g., String).
 */
public abstract class InMemoryRepository<T, ID> implements Repository<T, ID> {

	protected final Map<ID, T> storage = new HashMap<>();

	/**
	 * Saves an entity to the repository. If an entity with the same ID exists, it
	 * is overwritten (update behavior).
	 *
	 * @param entity The entity to be saved.
	 * @return The saved entity.
	 */
	@Override
	public T save(T entity) {
		storage.put(getId(entity), entity);
		return entity;
	}

	@Override
	public Optional<T> findById(ID id) {
		return Optional.ofNullable(storage.get(id));
	}

	@Override
	public List<T> findAll() {
		return new ArrayList<>(storage.values());
	}

	@Override
	public void deleteById(ID id) {
		storage.remove(id);
	}

	protected abstract ID getId(T entity);
}
