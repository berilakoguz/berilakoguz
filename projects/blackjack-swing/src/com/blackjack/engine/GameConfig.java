package com.blackjack.engine;

public class GameConfig {
    private Difficulty difficulty = Difficulty.NORMAL;

    private int numDecks = 6;                // real casino common
    private boolean dealerHitsSoft17 = false; // S17 default (player-friendly)
    private boolean animations = true;

    private int startingBankroll = 1000;     // score = bankroll
    private int defaultBet = 50;             // 3:2 için çift sayı iyi
    private int maxHands = 0;                // 0 = limitsiz, istersen 20 yap

    public Difficulty getDifficulty() { return difficulty; }
    public void setDifficulty(Difficulty difficulty) { this.difficulty = difficulty; }

    public int getNumDecks() { return numDecks; }
    public void setNumDecks(int numDecks) { this.numDecks = Math.max(1, Math.min(8, numDecks)); }

    public boolean isDealerHitsSoft17() { return dealerHitsSoft17; }
    public void setDealerHitsSoft17(boolean dealerHitsSoft17) { this.dealerHitsSoft17 = dealerHitsSoft17; }

    public boolean isAnimations() { return animations; }
    public void setAnimations(boolean animations) { this.animations = animations; }

    public int getStartingBankroll() { return startingBankroll; }
    public void setStartingBankroll(int startingBankroll) { this.startingBankroll = Math.max(100, startingBankroll); }

    public int getDefaultBet() { return defaultBet; }
    public void setDefaultBet(int defaultBet) { this.defaultBet = Math.max(10, defaultBet); }

    public int getMaxHands() { return maxHands; }
    public void setMaxHands(int maxHands) { this.maxHands = Math.max(0, maxHands); }
}
