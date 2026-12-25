package com.blackjack.ui;

import javax.swing.*;
import java.awt.*;

public class GameOverPanel extends JPanel {
    private final JLabel msg = new JLabel("", SwingConstants.CENTER);
    private final JLabel score = new JLabel("", SwingConstants.CENTER);

    public GameOverPanel(Runnable toMenu, Runnable restart) {
        setLayout(new GridBagLayout());
        GridBagConstraints c = new GridBagConstraints();
        c.insets = new Insets(10,10,10,10);
        c.fill = GridBagConstraints.HORIZONTAL;
        c.gridx = 0;

        msg.setFont(new Font("SansSerif", Font.BOLD, 28));
        score.setFont(new Font("SansSerif", Font.PLAIN, 18));

        JButton again = new JButton("Tekrardan Basla");
        JButton menu = new JButton("Ana Menuye Don");

        again.addActionListener(e -> restart.run());
        menu.addActionListener(e -> toMenu.run());

        c.gridy = 0; add(msg, c);
        c.gridy = 1; add(score, c);
        c.gridy = 2; add(again, c);
        c.gridy = 3; add(menu, c);
    }

    public void setResult(String message, int bankroll) {
        msg.setText(message);
        score.setText("Final Bankroll (Score): " + bankroll);
    }
}
