package analogclock;

import java.awt.Color;
import java.time.LocalTime;

public class HourHand extends ClockHand {

    public HourHand(int length) {
        
        super(length, 15, Color.black);
    }

    @Override
    public double calculateAngle(LocalTime time) {
       
        int hour = time.getHour() % 12; 
        return (hour * 30) + (time.getMinute() * 0.5);
    }
}
