package com.blackjack.persistence;

import java.time.LocalDate;

public class HighScoreEntry {
    private final String name;
    private final int score;
    private final LocalDate date;

    public HighScoreEntry(String name, int score, LocalDate date) {
        this.name = name;
        this.score = score;
        this.date = date;
    }

    public String getName() { return name; }
    public int getScore() { return score; }
    public LocalDate getDate() { return date; }
}
