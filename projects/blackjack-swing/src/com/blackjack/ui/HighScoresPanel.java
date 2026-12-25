package com.blackjack.ui;

import com.blackjack.persistence.HighScoreEntry;
import com.blackjack.persistence.HighScoreManager;

import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.*;
import java.util.List;

public class HighScoresPanel extends JPanel {
    private final HighScoreManager manager;
    private final DefaultTableModel model;

    public HighScoresPanel(HighScoreManager manager, Runnable onBack) {
        this.manager = manager;
        setLayout(new BorderLayout(10,10));

        model = new DefaultTableModel(new Object[]{"Name", "Bankroll", "Date"}, 0) {
            @Override public boolean isCellEditable(int r, int c) { return false; }
        };

        JTable table = new JTable(model);
        table.setRowHeight(24);

        JButton back = new JButton("Back to Menu");
        back.addActionListener(e -> onBack.run());

        add(new JScrollPane(table), BorderLayout.CENTER);
        add(back, BorderLayout.SOUTH);

        reload();
    }

    public void reload() {
        model.setRowCount(0);
        List<HighScoreEntry> list = manager.load();
        for (HighScoreEntry e : list) {
            model.addRow(new Object[]{e.getName(), e.getScore(), e.getDate()});
        }
    }
}
