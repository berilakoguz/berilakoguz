package com.blackjack.model;

import javax.swing.*;
import java.awt.*;
import java.awt.image.BufferedImage;

final class CardIconFactory {
    private CardIconFactory(){}

    static ImageIcon front(Card c, int w, int h) {
        BufferedImage img = new BufferedImage(w, h, BufferedImage.TYPE_INT_ARGB);
        Graphics2D g = img.createGraphics();
        g.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);

        g.setColor(Color.WHITE);
        g.fillRoundRect(0,0,w-1,h-1,18,18);
        g.setColor(Color.BLACK);
        g.drawRoundRect(0,0,w-1,h-1,18,18);

        g.setColor(c.suit().isRed() ? new Color(170, 0, 0) : Color.BLACK);

        g.setFont(new Font("SansSerif", Font.BOLD, 22));
        g.drawString(c.rank().label(), 10, 28);
        g.drawString(c.suit().symbol(), 10, 55);

        g.setFont(new Font("SansSerif", Font.BOLD, 52));
        FontMetrics fm = g.getFontMetrics();
        String mid = c.suit().symbol();
        g.drawString(mid, (w - fm.stringWidth(mid))/2, (h/2) + 18);

        g.dispose();
        return new ImageIcon(img);
    }

    static ImageIcon back(int w, int h) {
        BufferedImage img = new BufferedImage(w, h, BufferedImage.TYPE_INT_ARGB);
        Graphics2D g = img.createGraphics();
        g.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);

        g.setColor(new Color(25, 80, 180));
        g.fillRoundRect(0,0,w-1,h-1,18,18);
        g.setColor(Color.WHITE);
        g.drawRoundRect(0,0,w-1,h-1,18,18);

        g.setFont(new Font("SansSerif", Font.BOLD, 26));
        String t = "BLACKJACK";
        FontMetrics fm = g.getFontMetrics();
        g.drawString(t, (w - fm.stringWidth(t))/2, (h/2)+9);

        g.dispose();
        return new ImageIcon(img);
    }
}
