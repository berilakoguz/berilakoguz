package com.blackjack.engine;

import com.blackjack.model.Card;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class DealerState {
    private final List<Card> cards = new ArrayList<>();

    public void clear() { cards.clear(); }
    public void add(Card c) { cards.add(c); }
    public List<Card> cards() { return Collections.unmodifiableList(cards); }

    public int value() {
        int sum = 0;
        int aces = 0;
        for (Card c : cards) {
            sum += c.baseValue();
            if (c.isAce()) aces++;
        }
        while (sum > 21 && aces > 0) { sum -= 10; aces--; }
        return sum;
    }

    public boolean isBust() { return value() > 21; }

    public boolean isSoft() {
        int sum = 0;
        int aces = 0;
        for (Card c : cards) {
            sum += c.baseValue();
            if (c.isAce()) aces++;
        }
        return aces > 0 && sum <= 21;
    }

    public boolean isNaturalBlackjack() {
        return cards.size() == 2 && value() == 21;
    }
}
