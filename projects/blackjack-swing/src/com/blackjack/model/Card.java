package com.blackjack.model;

import javax.swing.*;

public class Card {
    private final Suit suit;
    private final Rank rank;

    public Card(Suit suit, Rank rank) {
        this.suit = suit;
        this.rank = rank;
    }

    public Suit suit() { return suit; }
    public Rank rank() { return rank; }
    public int baseValue() { return rank.baseValue(); }
    public boolean isAce() { return rank.isAce(); }

    public String shortName() {
        return rank.label() + suit.symbol();
    }

    public ImageIcon frontIcon(int w, int h) {
        return CardIconFactory.front(this, w, h);
    }

    public static ImageIcon backIcon(int w, int h) {
        return CardIconFactory.back(w, h);
    }

    // Split için "aynı değer" kontrolü: 10,J,Q,K hepsi 10 değerinde sayılabilir
    public int splitValue() {
        return baseValue();
    }
}
