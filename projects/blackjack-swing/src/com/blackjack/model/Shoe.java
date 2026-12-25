package com.blackjack.model;

import java.util.*;

public class Shoe {
    private final List<Card> cards = new ArrayList<>();
    private final Random rng = new Random();
    private int numDecks;
    private double reshuffleAt = 0.25; // %25 kalınca yeniden karıştır

    public Shoe(int numDecks) {
        setNumDecks(numDecks);
        reset();
    }

    public void setNumDecks(int n) {
        this.numDecks = Math.max(1, Math.min(8, n));
    }

    public void setReshuffleAt(double fractionLeft) {
        reshuffleAt = Math.max(0.05, Math.min(0.5, fractionLeft));
    }

    public void reset() {
        cards.clear();
        for (int d = 0; d < numDecks; d++) {
            for (Suit s : Suit.values()) {
                for (Rank r : Rank.values()) {
                    cards.add(new Card(s, r));
                }
            }
        }
        shuffle();
    }

    public void shuffle() {
        Collections.shuffle(cards, rng);
    }

    public Card draw() {
        if (cards.isEmpty()) return null;
        return cards.remove(cards.size()-1);
    }

    public int size() { return cards.size(); }
    public int fullSize() { return numDecks * 52; }

    public boolean shouldReshuffle() {
        return size() <= (int)(fullSize() * reshuffleAt);
    }
}
