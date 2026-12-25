package com.blackjack.ui;

import com.blackjack.engine.Difficulty;
import com.blackjack.engine.GameConfig;

import javax.swing.*;
import java.awt.*;

public class SettingsPanel extends JPanel {
    public SettingsPanel(GameConfig cfg, Runnable onBack) {
        setLayout(new GridBagLayout());
        GridBagConstraints c = new GridBagConstraints();
        c.insets = new Insets(10,10,10,10);
        c.fill = GridBagConstraints.HORIZONTAL;
        c.gridx = 0;

        JLabel title = new JLabel("Settings", SwingConstants.CENTER);
        title.setFont(new Font("SansSerif", Font.BOLD, 26));

        JComboBox<Difficulty> diff = new JComboBox<>(Difficulty.values());
        diff.setSelectedItem(cfg.getDifficulty());

        JSpinner decks = new JSpinner(new SpinnerNumberModel(cfg.getNumDecks(), 1, 8, 1));
        JCheckBox soft17 = new JCheckBox("Dealer hits Soft-17 (H17)", cfg.isDealerHitsSoft17());
        JCheckBox anim = new JCheckBox("Animations (dealer delay)", cfg.isAnimations());

        JSpinner bankroll = new JSpinner(new SpinnerNumberModel(cfg.getStartingBankroll(), 100, 100000, 100));
        JSpinner bet = new JSpinner(new SpinnerNumberModel(cfg.getDefaultBet(), 10, 5000, 10));
        JSpinner maxHands = new JSpinner(new SpinnerNumberModel(cfg.getMaxHands(), 0, 500, 1));

        JButton save = new JButton("Save");
        JButton back = new JButton("Back to Menu");

        save.addActionListener(e -> {
            cfg.setDifficulty((Difficulty) diff.getSelectedItem());
            cfg.setNumDecks((Integer) decks.getValue());
            cfg.setDealerHitsSoft17(soft17.isSelected());
            cfg.setAnimations(anim.isSelected());
            cfg.setStartingBankroll((Integer) bankroll.getValue());
            cfg.setDefaultBet((Integer) bet.getValue());
            cfg.setMaxHands((Integer) maxHands.getValue());
            JOptionPane.showMessageDialog(this, "Saved!");
        });

        back.addActionListener(e -> onBack.run());

        c.gridy = 0; add(title, c);

        c.gridy = 1; add(new JLabel("Difficulty:"), c);
        c.gridy = 2; add(diff, c);

        c.gridy = 3; add(new JLabel("Number of decks:"), c);
        c.gridy = 4; add(decks, c);

        c.gridy = 5; add(soft17, c);
        c.gridy = 6; add(anim, c);

        c.gridy = 7; add(new JLabel("Starting bankroll:"), c);
        c.gridy = 8; add(bankroll, c);

        c.gridy = 9; add(new JLabel("Default bet (use even numbers):"), c);
        c.gridy = 10; add(bet, c);

        c.gridy = 11; add(new JLabel("Max hands (0 = unlimited):"), c);
        c.gridy = 12; add(maxHands, c);

        c.gridy = 13; add(save, c);
        c.gridy = 14; add(back, c);
    }
}
