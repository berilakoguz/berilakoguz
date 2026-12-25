package com.blackjack.persistence;

import java.io.*;
import java.nio.file.*;
import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

public class HighScoreManager {
    private final Path file = Paths.get("highscores.csv");

    public List<HighScoreEntry> load() {
        if (!Files.exists(file)) return new ArrayList<>();
        List<HighScoreEntry> list = new ArrayList<>();
        try (BufferedReader br = Files.newBufferedReader(file)) {
            String line;
            while ((line = br.readLine()) != null) {
                line = line.trim();
                if (line.isEmpty()) continue;
                String[] p = line.split(",", -1);
                if (p.length != 3) continue;
                String name = p[0];
                int score;
                try { score = Integer.parseInt(p[1]); } catch (Exception e) { continue; }
                LocalDate date;
                try { date = LocalDate.parse(p[2]); } catch (Exception e) { date = LocalDate.now(); }
                list.add(new HighScoreEntry(name, score, date));
            }
        } catch (IOException ignored) {}
        return list;
    }

    public void add(String name, int score) {
        List<HighScoreEntry> all = load();
        all.add(new HighScoreEntry(name, score, LocalDate.now()));
        all = all.stream()
                .sorted(Comparator.comparingInt(HighScoreEntry::getScore).reversed())
                .limit(10)
                .collect(Collectors.toList());
        save(all);
    }

    private void save(List<HighScoreEntry> list) {
        try (BufferedWriter bw = Files.newBufferedWriter(file)) {
            for (HighScoreEntry e : list) {
                bw.write(e.getName() + "," + e.getScore() + "," + e.getDate());
                bw.newLine();
            }
        } catch (IOException ignored) {}
    }
}
