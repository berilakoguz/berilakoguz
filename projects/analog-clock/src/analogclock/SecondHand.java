package analogclock;

import java.awt.Color;
import java.time.LocalTime;

public class SecondHand extends ClockHand {

    public SecondHand(int length) {

        super(length, 1, Color.RED);
    }

    @Override
    public double calculateAngle(LocalTime time) {
    
        return time.getSecond() * 6.0;
    }
}
