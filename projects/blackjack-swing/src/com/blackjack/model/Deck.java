package com.blackjack.model;

import java.util.*;

public class Deck {
    private final List<Card> cards = new ArrayList<>();
    private final Random rng = new Random();

    public Deck() { reset(); }

    public void reset() {
        cards.clear();
        for (Suit s : Suit.values()) {
            for (Rank r : Rank.values()) {
                cards.add(new Card(s, r));
            }
        }
        shuffle();
    }

    public void shuffle() {
        Collections.shuffle(cards, rng);
    }

    public Card draw() {
        if (cards.isEmpty()) return null;
        return cards.remove(cards.size() - 1);
    }

    public int size() { return cards.size(); }
}
