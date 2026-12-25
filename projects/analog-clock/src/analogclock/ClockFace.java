package analogclock;

import java.awt.Color;
import java.awt.Graphics;

public class ClockFace {
    private int radius; 

    public ClockFace(int radius) {
        this.radius = radius;
    }

    public void draw(Graphics g, int centerX, int centerY) {
      
        g.setColor(new Color(220,220,220));
        g.fillOval(centerX - radius, centerY - radius, 2 * radius, 2 * radius);
        g.setColor(new Color(183,110,121));
        g.drawOval(centerX - radius, centerY - radius, 2 * radius, 2 * radius);

        
        g.fillOval(centerX - 3, centerY - 3, 6, 6);

        for (int i = 1; i <= 12; i++) {
   
            double angleRad = Math.toRadians(i * 30);
            
           
            int lineStartRadius = radius - 15; 
            
            int x1 = (int) (centerX + lineStartRadius * Math.sin(angleRad));
            int y1 = (int) (centerY - lineStartRadius * Math.cos(angleRad));
            
            int x2 = (int) (centerX + radius * Math.sin(angleRad));
            int y2 = (int) (centerY - radius * Math.cos(angleRad));

            g.drawLine(x1, y1, x2, y2);
        }
    }
}
