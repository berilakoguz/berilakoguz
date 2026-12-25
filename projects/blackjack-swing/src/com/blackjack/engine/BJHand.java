package com.blackjack.engine;

import com.blackjack.model.Card;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class BJHand {
    private final List<Card> cards = new ArrayList<>();
    private int bet;
    private boolean finished = false;
    private boolean doubled = false;
    private boolean fromSplit = false;   // split sonrası elde blackjack 3:2 olmasın
    private boolean splitAces = false;

    public BJHand(int bet) {
        this.bet = bet;
    }

    public List<Card> cards() { return Collections.unmodifiableList(cards); }
    public void add(Card c) { cards.add(c); }

    public int bet() { return bet; }
    public void setBet(int bet) { this.bet = bet; }

    public boolean isFinished() { return finished; }
    public void finish() { this.finished = true; }

    public boolean isDoubled() { return doubled; }
    public void setDoubled(boolean doubled) { this.doubled = doubled; }

    public boolean isFromSplit() { return fromSplit; }
    public void setFromSplit(boolean fromSplit) { this.fromSplit = fromSplit; }

    public boolean isSplitAces() { return splitAces; }
    public void setSplitAces(boolean splitAces) { this.splitAces = splitAces; }

    public int value() {
        int sum = 0;
        int aces = 0;
        for (Card c : cards) {
            sum += c.baseValue();
            if (c.isAce()) aces++;
        }
        while (sum > 21 && aces > 0) {
            sum -= 10; // Ace 11 -> 1
            aces--;
        }
        return sum;
    }

    public boolean isBust() { return value() > 21; }

    public boolean isSoft() {
        // en az bir ace 11 sayılabiliyorsa soft
        int sum = 0;
        int aces = 0;
        for (Card c : cards) {
            sum += c.baseValue();
            if (c.isAce()) aces++;
        }
        return aces > 0 && sum <= 21; // ace 11 kullanılabilir
    }

    public boolean isNaturalBlackjack() {
        return cards.size() == 2 && value() == 21 && !fromSplit;
    }
}
