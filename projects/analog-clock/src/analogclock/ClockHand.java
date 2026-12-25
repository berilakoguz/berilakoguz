package analogclock;

import java.awt.Color;
import java.awt.Graphics;
import java.time.LocalTime;


public abstract class ClockHand {
    protected int length;  
    protected int width;  
    protected Color color; 

    public ClockHand(int length, int width, Color color) {
        this.length = length;
        this.width = width;
        this.color = color;
    }

   
    public abstract double calculateAngle(LocalTime time);

    
    public void draw(Graphics g, int centerX, int centerY, LocalTime time) {
        double angleDegrees = calculateAngle(time);
       
        double angleRadians = Math.toRadians(angleDegrees);


        int x2 = (int) (centerX + length * Math.sin(angleRadians));
        int y2 = (int) (centerY - length * Math.cos(angleRadians));

        g.setColor(color);
        
        g.drawLine(centerX, centerY, x2, y2);
        
       
        if (width > 1) {
            g.drawLine(centerX + 1, centerY + 1, x2 + 1, y2 + 1);
            g.drawLine(centerX + 2, centerY + 2, x2 + 2, y2 + 2);
        }
    }
}
