package com.university.util;

/**
 * A generic wrapper class for service operation results. Used to avoid throwing
 * exceptions for expected business failures (defensive programming).
 *
 * @param <T> The type of the value returned on success.
 */
public class Result<T> {
	private final T value;
	private final String error;

	private Result(T value, String error) {
		this.value = value;
		this.error = error;
	}

	/**
	 * Creates a successful result containing the requested value.
	 * 
	 * @param v The value to return.
	 * @return A Result object with isOk() == true.
	 */
	public static <T> Result<T> ok(T value) {
		return new Result<>(value, null);
	}

	/**
	 * Creates a failed result containing an error message.
	 * 
	 * @param e The error description.
	 * @return A Result object with isOk() == false.
	 */
	public static <T> Result<T> fail(String error) {
		return new Result<>(null, error);
	}

	public boolean isOk() {
		return error == null;
	}

	public T getValue() {
		return value;
	}

	public String getError() {
		return error;
	}
}
