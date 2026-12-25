package analogclock;

import javax.swing.JPanel;
import java.awt.Graphics;
import java.time.LocalTime;

public class ClockPanel extends JPanel {
    
    private ClockFace face;
    private HourHand hourHand;
    private MinuteHand minuteHand;
    private SecondHand secondHand;

    
    public ClockPanel() {
        
    }

    
    @Override
    protected void paintComponent(Graphics g) {
        super.paintComponent(g); 

       
        int centerX = getWidth() / 2;
        int centerY = getHeight() / 2;
        
       
        int radius = Math.min(centerX, centerY) - 20;

 
        face = new ClockFace(radius);
        
        
        secondHand = new SecondHand((int)(radius * 0.90));
        minuteHand = new MinuteHand((int)(radius * 0.75));
        hourHand = new HourHand((int)(radius * 0.50));

       
        LocalTime now = LocalTime.now();

       
        face.draw(g, centerX, centerY);
        hourHand.draw(g, centerX, centerY, now);
        minuteHand.draw(g, centerX, centerY, now);
        secondHand.draw(g, centerX, centerY, now);
    }
}
