package com.blackjack.ui;

import com.blackjack.engine.*;
import com.blackjack.model.Card;
import com.blackjack.persistence.HighScoreManager;

import javax.swing.*;
import java.awt.*;
import java.util.function.BiConsumer;

public class GamePanel extends JPanel {
    private final GameEngine engine;
    private final GameConfig config;
    private final HighScoreManager scores;
    private final BiConsumer<String, Integer> onGameOver;
    private final Runnable onMenu;

    private final JLabel status = new JLabel(" ", SwingConstants.CENTER);

    private final JLabel bankrollLabel = new JLabel();
    private final JLabel betLabel = new JLabel();
    private final JLabel shoeLabel = new JLabel();
    private final JLabel dealerValueLabel = new JLabel();
    private final JLabel playerValueLabel = new JLabel();

    private final JSpinner betSpinner;

    private final JPanel dealerCards = new JPanel(new FlowLayout(FlowLayout.CENTER, 10, 10));
    private final JPanel playerHandsPanel = new JPanel();

    private final JButton hit = new JButton("Hit");
    private final JButton stand = new JButton("Stand");
    private final JButton dbl = new JButton("Double");
    private final JButton split = new JButton("Split");
    private final JButton newHand = new JButton("New Hand");
    private final JButton menu = new JButton("Menu");

    private Timer dealerTimer;

    // --- NEW: prevent duplicate saves, and support saving on Menu ---
    private int lastSavedScore = -1;

    public GamePanel(GameEngine engine, GameConfig config, HighScoreManager scores,
                     BiConsumer<String, Integer> onGameOver, Runnable onMenu) {
        this.engine = engine;
        this.config = config;
        this.scores = scores;
        this.onGameOver = onGameOver;
        this.onMenu = onMenu;

        setLayout(new BorderLayout(10, 10));

        status.setFont(new Font("SansSerif", Font.BOLD, 18));

        JPanel top = new JPanel(new BorderLayout());
        top.add(status, BorderLayout.CENTER);

        // Right info
        JPanel right = new JPanel();
        right.setLayout(new BoxLayout(right, BoxLayout.Y_AXIS));
        right.add(bankrollLabel);
        right.add(Box.createVerticalStrut(6));
        right.add(betLabel);
        right.add(Box.createVerticalStrut(6));
        right.add(shoeLabel);
        right.add(Box.createVerticalStrut(12));
        right.add(dealerValueLabel);
        right.add(Box.createVerticalStrut(6));
        right.add(playerValueLabel);

        // Bet spinner
        betSpinner = new JSpinner(new SpinnerNumberModel(config.getDefaultBet(), 10, 5000, 10));
        JPanel betPanel = new JPanel(new FlowLayout(FlowLayout.LEFT));
        betPanel.add(new JLabel("Bet:"));
        betPanel.add(betSpinner);
        JButton applyBet = new JButton("Apply Bet");
        betPanel.add(applyBet);

        applyBet.addActionListener(e -> {
            if (engine.phase() == Phase.HAND_OVER) {
                engine.setBet((Integer) betSpinner.getValue());
                refreshAll();
            } else {
                JOptionPane.showMessageDialog(this, "Bet only changeable after the hand (HAND_OVER).");
            }
        });

        right.add(Box.createVerticalStrut(14));
        right.add(betPanel);

        // Center
        JPanel center = new JPanel(new GridLayout(2, 1));
        center.add(wrap("Dealer", dealerCards));

        playerHandsPanel.setLayout(new BoxLayout(playerHandsPanel, BoxLayout.Y_AXIS));
        center.add(wrap("Player Hands", new JScrollPane(playerHandsPanel)));

        // Bottom controls
        JPanel bottom = new JPanel(new FlowLayout(FlowLayout.CENTER, 10, 10));
        bottom.add(hit);
        bottom.add(stand);
        bottom.add(dbl);
        bottom.add(split);
        bottom.add(newHand);
        bottom.add(menu);

        hit.addActionListener(e -> {
            engine.hit();
            refreshAll();
            maybeAdvanceDealerOrGameOver();
        });

        stand.addActionListener(e -> {
            engine.stand();
            refreshAll();
            startDealerIfNeeded();
        });

        dbl.addActionListener(e -> {
            engine.doubleDown();
            refreshAll();
            startDealerIfNeeded();
        });

        split.addActionListener(e -> {
            engine.split();
            refreshAll();
            startDealerIfNeeded();
        });

        newHand.addActionListener(e -> {
            stopDealerTimer();
            engine.startHand();
            refreshAll();
            maybeAdvanceDealerOrGameOver();
        });

        // --- FIX: save score when returning to Menu ---
        menu.addActionListener(e -> {
            stopDealerTimer();

            // Save only if game started
            if (engine.player() != null) {
                int scoreNow = currentTotalScore();

                // Save only if improved since last save (avoids duplicates)
                if (scoreNow > lastSavedScore) {
                    scores.add(engine.player().name(), scoreNow);
                    lastSavedScore = scoreNow;
                }
            }

            onMenu.run();
        });

        add(top, BorderLayout.NORTH);
        add(center, BorderLayout.CENTER);
        add(right, BorderLayout.EAST);
        add(bottom, BorderLayout.SOUTH);

        refreshAll();
        maybeAdvanceDealerOrGameOver();
    }

    private JPanel wrap(String title, JComponent inside) {
        JPanel p = new JPanel(new BorderLayout());
        JLabel t = new JLabel(title, SwingConstants.CENTER);
        t.setFont(new Font("SansSerif", Font.BOLD, 16));
        p.add(t, BorderLayout.NORTH);
        p.add(inside, BorderLayout.CENTER);
        return p;
    }

    // --- NEW: reset save state when a new game starts (call from MainFrame after startNewGame) ---
    public void resetScoreSaveState() {
        lastSavedScore = -1;
    }

    // --- NEW: compute total score including in-play bet(s) ---
    private int currentTotalScore() {
        if (engine.player() == null) return 0;
        int inPlay = 0;
        for (BJHand h : engine.player().hands()) inPlay += h.bet();
        return engine.bankroll() + inPlay;
    }

    public void refreshAll() {
        // FIX: Dealer turundayken timer'ı durdurma (yoksa dealer hiç oynayamaz)
        if (engine.phase() != Phase.DEALER_TURN) {
            stopDealerTimer();
        }

        if (engine.player() == null) {
            status.setText("Not started.");
            bankrollLabel.setText("");
            betLabel.setText("");
            shoeLabel.setText("");
            dealerValueLabel.setText("");
            playerValueLabel.setText("");
            return;
        }

        status.setText(engine.status());

        // More understandable bankroll display
        int inPlay = 0;
        for (BJHand h : engine.player().hands()) inPlay += h.bet();
        int total = engine.bankroll() + inPlay;

        bankrollLabel.setText("Bankroll: " + total + "  (Available: " + engine.bankroll() + " | In-play: " + inPlay + ")");
        betLabel.setText("Current Bet: " + engine.bet());
        shoeLabel.setText("Shoe Cards Left: " + engine.shoeSize());

        // Dealer cards
        dealerCards.removeAll();
        int w = 90, h = 130;

        boolean hideHole = engine.isDealerHoleHidden();
        int i = 0;
        for (Card c : engine.dealer().cards()) {
            JLabel lbl = new JLabel();
            if (hideHole && i == 1) lbl.setIcon(Card.backIcon(w, h));
            else lbl.setIcon(c.frontIcon(w, h));
            dealerCards.add(lbl);
            i++;
        }

        // Dealer value label
        if (hideHole) dealerValueLabel.setText("Dealer: ?");
        else dealerValueLabel.setText("Dealer: " + engine.dealer().value());

        // Player hands render
        playerHandsPanel.removeAll();
        PlayerState ps = engine.player();

        for (int hi = 0; hi < ps.hands().size(); hi++) {
            BJHand hand = ps.hands().get(hi);

            JPanel row = new JPanel(new BorderLayout());
            String head = "Hand " + (hi + 1) + " | value=" + hand.value() + " | bet=" + hand.bet();
            if (hi == ps.activeIndex() && engine.phase() == Phase.PLAYER_TURN) head += "  <-- ACTIVE";
            JLabel label = new JLabel(head);

            JPanel cardsPanel = new JPanel(new FlowLayout(FlowLayout.LEFT, 8, 8));
            for (Card c : hand.cards()) {
                cardsPanel.add(new JLabel(c.frontIcon(w, h)));
            }

            row.add(label, BorderLayout.NORTH);
            row.add(cardsPanel, BorderLayout.CENTER);
            row.setBorder(BorderFactory.createEmptyBorder(6, 6, 6, 6));

            playerHandsPanel.add(row);
        }

        playerValueLabel.setText(ps.name() + " active value: " + ps.activeHand().value());

        // Buttons enable/disable
        Phase ph = engine.phase();
        hit.setEnabled(ph == Phase.PLAYER_TURN && engine.canHit());
        stand.setEnabled(ph == Phase.PLAYER_TURN && engine.canStand());
        dbl.setEnabled(ph == Phase.PLAYER_TURN && engine.canDouble());
        split.setEnabled(ph == Phase.PLAYER_TURN && engine.canSplit());
        newHand.setEnabled(ph == Phase.HAND_OVER);
        betSpinner.setEnabled(ph == Phase.HAND_OVER);

        revalidate();
        repaint();
    }

    private void startDealerIfNeeded() {
        if (engine.phase() != Phase.DEALER_TURN) {
            maybeAdvanceDealerOrGameOver();
            return;
        }

        // If animations disabled: finish dealer instantly
        if (!config.isAnimations()) {
            engine.finishDealerAndSettle();
            refreshAll();
            maybeAdvanceDealerOrGameOver();
            return;
        }

        // already running
        if (dealerTimer != null && dealerTimer.isRunning()) return;

        dealerTimer = new Timer(650, e -> {
            if (engine.phase() != Phase.DEALER_TURN) {
                stopDealerTimer();
                return;
            }

            if (engine.dealerShouldHit()) {
                engine.dealerHitOnce();
                refreshAll();
            } else {
                engine.finishDealerAndSettle();
                refreshAll();
                stopDealerTimer();
                maybeAdvanceDealerOrGameOver();
            }

            if (engine.phase() == Phase.HAND_OVER || engine.phase() == Phase.GAME_OVER) {
                stopDealerTimer();
                refreshAll();
                maybeAdvanceDealerOrGameOver();
            }
        });

        dealerTimer.setRepeats(true);
        dealerTimer.start();

        refreshAll();
    }

    private void maybeAdvanceDealerOrGameOver() {
        if (engine.phase() == Phase.DEALER_TURN) {
            startDealerIfNeeded();
            return;
        }

        if (engine.isGameOver()) {
            // Save final score (use total score)
            int finalScore = currentTotalScore();
            if (finalScore > lastSavedScore) {
                scores.add(engine.player().name(), finalScore);
                lastSavedScore = finalScore;
            }
            onGameOver.accept("Oyun Bitti!", finalScore);
        }
    }

    private void stopDealerTimer() {
        if (dealerTimer != null) {
            dealerTimer.stop();
            dealerTimer = null;
        }
    }
}
