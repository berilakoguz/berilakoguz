package com.blackjack.engine;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class PlayerState {
    private final String name;
    private final List<BJHand> hands = new ArrayList<>();
    private int activeIndex = 0;

    public PlayerState(String name) {
        this.name = name;
    }

    public String name() { return name; }

    public void resetToSingleHand(int bet) {
        hands.clear();
        hands.add(new BJHand(bet));
        activeIndex = 0;
    }

    public List<BJHand> hands() { return Collections.unmodifiableList(hands); }

    public BJHand activeHand() { return hands.get(activeIndex); }

    public int activeIndex() { return activeIndex; }

    public boolean hasSplit() { return hands.size() == 2; }

    public void splitIntoTwoHands(BJHand h1, BJHand h2) {
        hands.clear();
        hands.add(h1);
        hands.add(h2);
        activeIndex = 0;
    }

    public boolean moveToNextHand() {
        if (activeIndex + 1 < hands.size()) {
            activeIndex++;
            return true;
        }
        return false;
    }

    public boolean allHandsFinished() {
        for (BJHand h : hands) if (!h.isFinished()) return false;
        return true;
    }
}
