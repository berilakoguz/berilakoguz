package com.university.model;

/**
 * Strategy interface for calculating tuition fees. Follows the Strategy Design
 * Pattern to allow dynamic switching of billing algorithms (e.g., Resident vs.
 * International rates) at runtime.
 */
public interface TuitionStrategy {

	/**
	 * Calculates the tuition fee based on the total enrolled credits.
	 * 
	 * @param totalCredits The sum of credits from all registered sections.
	 * @return The total cost.
	 */
	double calculateTuition(int totalCredits);
}
