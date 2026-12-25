package analogclock;

import java.awt.Color;
import java.time.LocalTime;

public class MinuteHand extends ClockHand {

    public MinuteHand(int length) {
      
        super(length, 10, Color.black);
    }

    @Override
    public double calculateAngle(LocalTime time) {
       
        return time.getMinute() * 6.0;
    }
}
