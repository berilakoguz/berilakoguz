package com.blackjack.model;

public enum Rank {
    TWO("2",2), THREE("3",3), FOUR("4",4), FIVE("5",5), SIX("6",6), SEVEN("7",7),
    EIGHT("8",8), NINE("9",9), TEN("10",10),
    JACK("J",10), QUEEN("Q",10), KING("K",10),
    ACE("A",11);

    private final String label;
    private final int baseValue;

    Rank(String label, int baseValue) {
        this.label = label;
        this.baseValue = baseValue;
    }

    public String label() { return label; }
    public int baseValue() { return baseValue; }
    public boolean isAce() { return this == ACE; }
}
