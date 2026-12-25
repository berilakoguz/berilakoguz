package com.blackjack.engine;

import com.blackjack.model.Card;
import com.blackjack.model.Shoe;

public class GameEngine {
    private final GameConfig config;

    private Shoe shoe;
    private PlayerState player;
    private DealerState dealer;

    private Phase phase = Phase.PLAYER_TURN;

    private int bankroll;
    private int currentBet;

    private int handsPlayed = 0;

    private String status = "";
    private boolean dealerHoleHidden = true;

    public GameEngine(GameConfig config) {
        this.config = config;
        this.shoe = new Shoe(config.getNumDecks());
        this.dealer = new DealerState();
    }

    public void startNewGame(String playerName) {
        shoe = new Shoe(config.getNumDecks());
        dealer = new DealerState();
        player = new PlayerState(playerName);

        bankroll = config.getStartingBankroll();
        currentBet = config.getDefaultBet();
        handsPlayed = 0;

        status = "New game started.";
        startHand();
    }

    public void startHand() {
        if (bankroll <= 0) {
            phase = Phase.GAME_OVER;
            status = "Bankroll bitti. Oyun bitti!";
            return;
        }
        if (config.getMaxHands() > 0 && handsPlayed >= config.getMaxHands()) {
            phase = Phase.GAME_OVER;
            status = "Max hands reached. Oyun bitti!";
            return;
        }

        if (shoe.shouldReshuffle()) shoe.reset();

        if (currentBet < 10) currentBet = 10;
        if (currentBet > bankroll) currentBet = Math.max(10, bankroll);

        dealer.clear();
        player.resetToSingleHand(currentBet);
        dealerHoleHidden = true;

        // Bet'i masaya koy (bankroll'dan düş)
        bankroll -= currentBet;

        // initial deal: player, dealer, player, dealer
        dealToPlayer();
        dealToDealer();
        dealToPlayer();
        dealToDealer();

        handsPlayed++;

        // Natural blackjack kontrol
        if (player.activeHand().isNaturalBlackjack() || dealer.isNaturalBlackjack()) {
            dealerHoleHidden = false;
            resolveNaturals();
            phase = Phase.HAND_OVER;
            return;
        }

        phase = Phase.PLAYER_TURN;
        status = "Senin sıran: Hit / Stand / Double / (Split varsa) Split";
    }

    private Card draw() {
        Card c = shoe.draw();
        if (c == null) { shoe.reset(); c = shoe.draw(); }
        return c;
    }

    private void dealToPlayer() {
        player.activeHand().add(draw());
    }

    private void dealToDealer() {
        dealer.add(draw());
    }

    private void resolveNaturals() {
        boolean pbj = player.activeHand().isNaturalBlackjack();
        boolean dbj = dealer.isNaturalBlackjack();

        if (pbj && dbj) {
            // Push: bet'i geri ver
            bankroll += player.activeHand().bet();
            status = "Push! İkisi de Blackjack.";
        } else if (pbj) {
            // 3:2 payout: toplam geri dönüş = bet + 1.5*bet
            int bet = player.activeHand().bet();
            int win = (bet * 3) / 2;
            bankroll += bet + win;
            status = "BLACKJACK! 3:2 kazanç.";
        } else {
            status = "Dealer BLACKJACK! Kaybettin.";
        }
    }

    // --- Player actions ---
    public boolean canHit() {
        return phase == Phase.PLAYER_TURN && !player.activeHand().isFinished();
    }

    public void hit() {
        if (!canHit()) return;

        // split aces kuralı: split aces ise genelde tek kart alıp durur
        if (player.activeHand().isSplitAces()) {
            status = "Split Aces: bu elde ekstra kart yok.";
            return;
        }

        dealToPlayer();
        int v = player.activeHand().value();

        if (v > 21) {
            player.activeHand().finish();
            status = "Bust! 21'i geçtin.";
            advanceAfterPlayerHandFinished();
        } else {
            status = "Hit: el değeri = " + v;
        }
    }

    public boolean canStand() {
        return phase == Phase.PLAYER_TURN;
    }

    public void stand() {
        if (!canStand()) return;
        player.activeHand().finish();
        status = "Stand.";
        advanceAfterPlayerHandFinished();
    }

    public boolean canDouble() {
        if (phase != Phase.PLAYER_TURN) return false;
        BJHand h = player.activeHand();
        // double down: ilk 2 kartta, ve split aces değil
        if (h.cards().size() != 2) return false;
        if (h.isSplitAces()) return false;
        return bankroll >= h.bet();
    }

    public void doubleDown() {
        if (!canDouble()) return;

        BJHand h = player.activeHand();

        // ikinci bet'i yatır
        bankroll -= h.bet();
        h.setBet(h.bet() * 2);
        h.setDoubled(true);

        // tek kart çek ve bitir
        dealToPlayer();
        h.finish();

        int v = h.value();
        if (v > 21) status = "Double + Bust! Kaybettin.";
        else status = "Double. El = " + v;

        advanceAfterPlayerHandFinished();
    }

    public boolean canSplit() {
        if (phase != Phase.PLAYER_TURN) return false;
        if (player.hasSplit()) return false; // sadece 1 split
        BJHand h = player.activeHand();
        if (h.cards().size() != 2) return false;

        // aynı değer (10,J,Q,K hepsi 10) ile split
        int v1 = h.cards().get(0).splitValue();
        int v2 = h.cards().get(1).splitValue();
        if (v1 != v2) return false;

        // ikinci bet
        return bankroll >= h.bet();
    }

    public void split() {
        if (!canSplit()) return;

        BJHand original = player.activeHand();
        int bet = original.bet();

        // ikinci bet'i yatır
        bankroll -= bet;

        Card c1 = original.cards().get(0);
        Card c2 = original.cards().get(1);

        BJHand h1 = new BJHand(bet);
        BJHand h2 = new BJHand(bet);
        h1.setFromSplit(true);
        h2.setFromSplit(true);

        h1.add(c1);
        h2.add(c2);

        // Eğer split aces ise: her ele 1 kart verip otomatik stand
        boolean splitAces = (c1.isAce() && c2.isAce());
        h1.setSplitAces(splitAces);
        h2.setSplitAces(splitAces);

        player.splitIntoTwoHands(h1, h2);

        // her ele birer kart
        h1.add(draw());
        h2.add(draw());

        if (splitAces) {
            h1.finish();
            player.moveToNextHand();
            h2.finish();
            advanceAfterPlayerHandFinished();
            status = "Split Aces: her ele 1 kart verildi, otomatik bitti.";
        } else {
            status = "Split yapıldı. 1. el oynanıyor.";
        }
    }

    private void advanceAfterPlayerHandFinished() {
        // aktif el bitti mi?
        if (!player.activeHand().isFinished()) return;

        // diğer ele geç
        boolean moved = player.moveToNextHand();
        if (moved) {
            status += " | Şimdi 2. el oynanıyor.";
            return;
        }

        // tüm eller bitti -> dealer turn
        phase = Phase.DEALER_TURN;
        dealerHoleHidden = false;
        status += " | Dealer oynuyor...";
    }

    // --- Dealer turn (UI Timer ile adım adım çağrılabilir) ---
    public boolean dealerShouldHit() {
        if (phase != Phase.DEALER_TURN) return false;

        int dv = dealer.value();
        if (dv < 17) return true;

        if (dv == 17 && dealer.isSoft() && config.isDealerHitsSoft17()) {
            return true; // H17
        }
        return false; // S17 ya da 18+
    }

    public void dealerHitOnce() {
        if (phase != Phase.DEALER_TURN) return;
        dealToDealer();
        if (!dealerShouldHit()) {
            finishDealerAndSettle();
        }
    }

    public void finishDealerAndSettle() {
        if (phase != Phase.DEALER_TURN) return;

        // dealer hits until rule satisfied (safety)
        while (dealerShouldHit()) dealToDealer();

        settleAllHands();
        phase = Phase.HAND_OVER;

        // oyun bitti mi?
        if (bankroll <= 0) {
            phase = Phase.GAME_OVER;
            status = "Bankroll bitti. Oyun bitti!";
        } else if (config.getMaxHands() > 0 && handsPlayed >= config.getMaxHands()) {
            phase = Phase.GAME_OVER;
            status = "Max hands reached. Oyun bitti!";
        } else {
            status += " | Yeni el için 'New Hand'.";
        }
    }

    private void settleAllHands() {
        int dv = dealer.value();
        boolean dbust = dealer.isBust();

        StringBuilder sb = new StringBuilder("Sonuçlar: ");
        for (int i = 0; i < player.hands().size(); i++) {
            BJHand h = player.hands().get(i);
            int pv = h.value();

            HandOutcome out;

            if (h.isBust()) {
                out = HandOutcome.DEALER_WIN;
            } else if (h.isNaturalBlackjack() && !dealer.isNaturalBlackjack()) {
                out = HandOutcome.PLAYER_BLACKJACK;
            } else if (dealer.isNaturalBlackjack() && !h.isNaturalBlackjack()) {
                out = HandOutcome.DEALER_WIN;
            } else if (dbust) {
                out = HandOutcome.PLAYER_WIN;
            } else {
                if (pv > dv) out = HandOutcome.PLAYER_WIN;
                else if (dv > pv) out = HandOutcome.DEALER_WIN;
                else out = HandOutcome.PUSH;
            }

            int bet = h.bet();

            // payout (bet zaten başta düşmüştü)
            if (out == HandOutcome.PUSH) {
                bankroll += bet;
            } else if (out == HandOutcome.PLAYER_WIN) {
                bankroll += bet * 2;
            } else if (out == HandOutcome.PLAYER_BLACKJACK) {
                int win = (bet * 3) / 2; // 3:2
                bankroll += bet + win;
            } // dealer win: 0

            sb.append("[El ").append(i+1).append(": ")
              .append(out.name()).append("] ");
        }
        status = sb.toString();
    }

    // --- UI helpers / getters ---
    public PlayerState player() { return player; }
    public DealerState dealer() { return dealer; }
    public Phase phase() { return phase; }
    public String status() { return status; }

    public int bankroll() { return bankroll; }
    public int bet() { return currentBet; }
    public void setBet(int bet) {
        // bet oyun sırasında sadece HAND_OVER'da değişsin (daha gerçekçi)
        this.currentBet = Math.max(10, bet);
    }

    public int shoeSize() { return shoe.size(); }
    public boolean isDealerHoleHidden() { return dealerHoleHidden; }

    public boolean isGameOver() { return phase == Phase.GAME_OVER; }
    public boolean isHandOver() { return phase == Phase.HAND_OVER; }
}
