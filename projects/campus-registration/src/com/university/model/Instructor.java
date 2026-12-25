package com.university.model;

public class Instructor extends Person {
	private String department;

	public Instructor(String id, String name, String email, String department) {
		super(id, name, email);
		this.department = department;
	}

	@Override
	public String getRole() {
		return "INSTRUCTOR";
	}

	@Override
	public void displayProfile() {
		System.out.println("Instructor Profile: " + getName() + " | Dept: " + department);
	}

	public String getDepartment() {
		return department;
	}
}
