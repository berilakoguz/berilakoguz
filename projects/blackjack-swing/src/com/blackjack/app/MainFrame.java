package com.blackjack.app;

import com.blackjack.engine.GameConfig;
import com.blackjack.engine.GameEngine;
import com.blackjack.persistence.HighScoreManager;
import com.blackjack.ui.*;

import javax.swing.*;
import java.awt.*;

public class MainFrame extends JFrame {
    private final CardLayout layout = new CardLayout();
    private final JPanel root = new JPanel(layout);

    private final GameConfig config = new GameConfig();
    private final GameEngine engine = new GameEngine(config);
    private final HighScoreManager scores = new HighScoreManager();

    private final MenuPanel menu;
    private final RulesPanel rules;
    private final SettingsPanel settings;
    private final HighScoresPanel highs;
    private final GamePanel game;
    private final GameOverPanel over;

    public MainFrame() {
        super("Blackjack (Real Rules)");
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setSize(1060, 700);
        setLocationRelativeTo(null);

        // IMPORTANT: highs must be initialized BEFORE menu, because menu uses highs in a lambda.
        highs = new HighScoresPanel(scores, this::showMenu);
        rules = new RulesPanel(this::showMenu);
        settings = new SettingsPanel(config, this::showMenu);

        menu = new MenuPanel(
                this::startNewGame,
                this::showRules,
                this::showHighScores,
                this::showSettings,
                this::exitApp
        );

        over = new GameOverPanel(
                this::showMenu,
                this::startNewGame
        );

        game = new GamePanel(
                engine, config, scores,
                (msg, bankroll) -> {
                    over.setResult(msg, bankroll);
                    showGameOver();
                },
                this::showMenu
        );

        root.add(menu, "MENU");
        root.add(rules, "RULES");
        root.add(settings, "SETTINGS");
        root.add(highs, "HIGHS");
        root.add(game, "GAME");
        root.add(over, "OVER");

        setContentPane(root);
        showMenu();
    }

    // -------- Navigation helpers --------
    private void show(String key) {
        layout.show(root, key);
    }

    private void showMenu() {
        show("MENU");
    }

    private void showRules() {
        show("RULES");
    }

    private void showSettings() {
        show("SETTINGS");
    }

    private void showHighScores() {
        highs.reload();
        show("HIGHS");
    }

    private void showGameOver() {
        show("OVER");
    }

    private void exitApp() {
        dispose();
    }

    // -------- Game flow --------
    private void startNewGame() {
        String name = JOptionPane.showInputDialog(this, "Player name:", "New Game", JOptionPane.QUESTION_MESSAGE);
        if (name == null) return;

        name = name.trim();
        if (name.isEmpty()) name = "Player";

        engine.startNewGame(name);
        game.refreshAll();
        show("GAME");
    }
}
