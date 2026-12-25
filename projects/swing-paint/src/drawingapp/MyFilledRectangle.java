package drawingapp;

import java.awt.*;

public class MyFilledRectangle extends MyShape {
    public MyFilledRectangle(int x1, int y1, int x2, int y2, Color color) {
        super(x1, y1, x2, y2, color);
    }

    @Override
    public void draw(Graphics g) {
        Graphics2D g2 = (Graphics2D) g.create();
        g2.setColor(getColor());
        g2.fillRect(left(), top(), width(), height());

       
        g2.setStroke(new BasicStroke(Math.max(1, getStrokeWidth())));
        g2.setColor(getColor().darker());
        g2.drawRect(left(), top(), width(), height());
        g2.dispose();
    }
}
