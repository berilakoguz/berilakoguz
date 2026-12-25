package drawingapp;

import javax.swing.*;
import java.awt.*;

public class ColorSwatchButton extends JToggleButton {
    private final Color swatchColor;

    public ColorSwatchButton(Color c) {
        this.swatchColor = c;
        setPreferredSize(new Dimension(58, 58));   
        setFocusPainted(false);
        setBorderPainted(false);
        setContentAreaFilled(false);
        setOpaque(false);
        setText("");
    }

    public Color getSwatchColor() {
        return swatchColor;
    }

    @Override
    protected void paintComponent(Graphics g) {
        Graphics2D g2 = (Graphics2D) g.create();
        g2.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);

        int w = getWidth();
        int h = getHeight();

      
        g2.setColor(new Color(55, 55, 55));
        g2.fillRect(0, 0, w, h);

  
        g2.setColor(new Color(255, 255, 255, 60));
        g2.drawLine(1, 1, w - 2, 1);
        g2.drawLine(1, 1, 1, h - 2);

      
        g2.setColor(new Color(0, 0, 0, 90));
        g2.drawLine(1, h - 2, w - 2, h - 2);
        g2.drawLine(w - 2, 1, w - 2, h - 2);

       
        g2.setColor(new Color(200, 200, 200));
        g2.setStroke(new BasicStroke(2));
        g2.drawRect(7, 7, w - 15, h - 15);

      
        g2.setColor(swatchColor);
        g2.fillRect(9, 9, w - 18, h - 18);

     
        g2.setColor(new Color(255, 255, 255, 90));
        g2.drawLine(10, 10, w - 10, 10);
        g2.drawLine(10, 10, 10, h - 10);

        g2.setColor(new Color(0, 0, 0, 60));
        g2.drawLine(10, h - 11, w - 11, h - 11);
        g2.drawLine(w - 11, 10, w - 11, h - 11);

     
        if (isSelected()) {
            g2.setColor(new Color(220, 60, 60));
            g2.setStroke(new BasicStroke(4));
            g2.drawRect(8, 8, w - 17, h - 17);
        }

        g2.dispose();
    }
}
