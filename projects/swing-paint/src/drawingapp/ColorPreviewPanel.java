package drawingapp;

import javax.swing.*;
import java.awt.*;

public class ColorPreviewPanel extends JComponent {
    private Color color = new Color(220, 220, 220); 

    public ColorPreviewPanel() {
        setPreferredSize(new Dimension(125, 135)); 
        setOpaque(false);
    }

    public void setColor(Color c) {
        if (c != null) {
            this.color = c;
            repaint();
        }
    }

    @Override
    protected void paintComponent(Graphics g) {
        Graphics2D g2 = (Graphics2D) g.create();
        g2.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);

        int w = getWidth();
        int h = getHeight();

     
        g2.setColor(new Color(28, 130, 28));
        g2.setStroke(new BasicStroke(8));
        g2.drawRect(4, 4, w - 9, h - 9);

     
        g2.setColor(new Color(90, 90, 90));
        g2.setStroke(new BasicStroke(2));
        g2.drawRect(10, 10, w - 21, h - 21);

   
        g2.setColor(new Color(205, 205, 205));
        g2.setStroke(new BasicStroke(2));
        g2.drawRect(12, 12, w - 25, h - 25);

    
        g2.setColor(color);
        g2.fillRect(14, 14, w - 28, h - 28);

      
        g2.setColor(new Color(255, 255, 255, 120));
        g2.drawLine(15, 15, w - 15, 15);
        g2.drawLine(15, 15, 15, h - 15);

        
        g2.setColor(new Color(0, 0, 0, 60));
        g2.drawLine(15, h - 15, w - 15, h - 15);
        g2.drawLine(w - 15, 15, w - 15, h - 15);

        g2.dispose();
    }
}
