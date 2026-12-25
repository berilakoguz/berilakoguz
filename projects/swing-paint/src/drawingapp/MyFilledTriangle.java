package drawingapp;

import java.awt.*;

public class MyFilledTriangle extends MyShape {
    public MyFilledTriangle(int x1, int y1, int x2, int y2, Color color) {
        super(x1, y1, x2, y2, color);
    }

    @Override
    public void draw(Graphics g) {
        int left = left();
        int right = left + width();
        int top = top();
        int bottom = top + height();
        int midX = (left + right) / 2;

        int[] xs = { midX, left, right };
        int[] ys = { top, bottom, bottom };

        Graphics2D g2 = (Graphics2D) g.create();
        g2.setColor(getColor());
        g2.fillPolygon(xs, ys, 3);

       
        g2.setColor(getColor().darker());
        g2.setStroke(new BasicStroke(Math.max(1, getStrokeWidth())));
        g2.drawPolygon(xs, ys, 3);

        g2.dispose();
    }
}
