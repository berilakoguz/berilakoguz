package com.blackjack.ui;

import javax.swing.*;
import java.awt.*;

public class RulesPanel extends JPanel {
    public RulesPanel(Runnable onBack) {
        setLayout(new BorderLayout(10,10));

        JTextArea area = new JTextArea();
        area.setEditable(false);
        area.setLineWrap(true);
        area.setWrapStyleWord(true);
        area.setFont(new Font("SansSerif", Font.PLAIN, 14));

        area.setText("""
                REAL BLACKJACK RULES (this project)
                
                Goal:
                - Get as close to 21 as possible WITHOUT going over 21.
                - If you go over 21 (bust), you lose that hand automatically.

                Actions:
                - Hit: take a card.
                - Stand: stop taking cards.
                - Double Down: only on your first 2 cards. You double your bet, take EXACTLY one more card, then stand.
                - Split: if your first 2 cards have the same value, you may split into 2 hands. You place a second bet equal to the first.
                  * Split Aces: each ace-hand gets ONE card, then stands automatically.
                  * A+10 after split is "21", not a natural blackjack (no 3:2).

                Dealer:
                - Dealer hits on 16 or less, stands on 17 or more.
                - Soft-17 rule can be changed in Settings.

                Payout:
                - Natural Blackjack (first 2 cards = 21) pays 3:2 (if dealer doesn't also have blackjack).
                - Normal win pays 1:1.
                - Push returns your bet.
                """);

        JButton back = new JButton("Back to Menu");
        back.addActionListener(e -> onBack.run());

        add(new JScrollPane(area), BorderLayout.CENTER);
        add(back, BorderLayout.SOUTH);
    }
}
