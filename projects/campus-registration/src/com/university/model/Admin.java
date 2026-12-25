package com.university.model;

public class Admin extends Person {
	public Admin(String id, String name, String email) {
		super(id, name, email);
	}

	@Override
	public String getRole() {
		return "ADMIN";
	}

	@Override
	public void displayProfile() {
		System.out.println("Admin Profile: " + getName());
	}
}
