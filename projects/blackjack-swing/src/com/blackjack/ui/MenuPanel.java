package com.blackjack.ui;

import javax.swing.*;
import java.awt.*;

public class MenuPanel extends JPanel {
    public MenuPanel(Runnable onStart, Runnable onRules, Runnable onHighScores, Runnable onSettings, Runnable onExit) {
        setLayout(new GridBagLayout());
        GridBagConstraints c = new GridBagConstraints();
        c.insets = new Insets(10,10,10,10);
        c.fill = GridBagConstraints.HORIZONTAL;
        c.gridx = 0;

        JLabel title = new JLabel("BLACKJACK", SwingConstants.CENTER);
        title.setFont(new Font("SansSerif", Font.BOLD, 34));

        JButton start = new JButton("Start New Game");
        JButton rules = new JButton("Rules / Instructions");
        JButton highs = new JButton("High Scores");
        JButton settings = new JButton("Settings");
        JButton exit = new JButton("Exit");

        start.addActionListener(e -> onStart.run());
        rules.addActionListener(e -> onRules.run());
        highs.addActionListener(e -> onHighScores.run());
        settings.addActionListener(e -> onSettings.run());
        exit.addActionListener(e -> onExit.run());

        c.gridy = 0; add(title, c);
        c.gridy = 1; add(start, c);
        c.gridy = 2; add(rules, c);
        c.gridy = 3; add(highs, c);
        c.gridy = 4; add(settings, c);
        c.gridy = 5; add(exit, c);
    }
}
