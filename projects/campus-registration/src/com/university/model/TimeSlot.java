package com.university.model;

/**
 * Represents a specific time interval on a specific day for a class meeting.
 * Implements {@link Comparable} to allow sorting of schedules chronologically
 * (e.g., Monday 09:00 comes before Monday 11:00).
 */
public class TimeSlot implements Comparable<TimeSlot> {
	private Day dayOfWeek;
	private int startTime;
	private int endTime;
	private String room;

	public TimeSlot(Day dayOfWeek, int startTime, int endTime, String room) {
		this.dayOfWeek = dayOfWeek;
		this.startTime = startTime;
		this.endTime = endTime;
		this.room = room;
	}

	public Day getDay() {
		return dayOfWeek;
	}

	public int getStart() {
		return startTime;
	}

	public int getEnd() {
		return endTime;
	}

	public String getRoom() {
		return room;
	} // Getter eklendi

	private String formatTime(int time) {
		int hour = time / 100;
		int min = time % 100;
		return String.format("%02d:%02d", hour, min);
	}

	@Override
	public String toString() {
		return dayOfWeek + " " + formatTime(startTime) + "-" + formatTime(endTime) + " (" + room + ")";
	}

	@Override
	public int compareTo(TimeSlot other) {

		int dayCompare = this.dayOfWeek.compareTo(other.dayOfWeek);
		if (dayCompare != 0)
			return dayCompare;

		return Integer.compare(this.startTime, other.startTime);
	}
}
