package drawingapp;

import java.awt.*;
import javax.swing.Icon;

public class ShapeIcon implements Icon {
    private final ShapeType type;
    private final int w, h;

    public ShapeIcon(ShapeType type, int w, int h) {
        this.type = type;
        this.w = w;
        this.h = h;
    }

    @Override public int getIconWidth() { return w; }
    @Override public int getIconHeight() { return h; }

    @Override
    public void paintIcon(java.awt.Component c, Graphics g, int x, int y) {
        Graphics2D g2 = (Graphics2D) g.create();
        g2.setColor(Color.DARK_GRAY);
        g2.setStroke(new BasicStroke(2));

        int pad = 3;
        int x1 = x + pad;
        int y1 = y + pad;
        int x2 = x + w - pad;
        int y2 = y + h - pad;

        switch (type) {
            case LINE -> g2.drawLine(x1, y2, x2, y1);
            case RECT -> g2.drawRect(x1, y1, x2 - x1, y2 - y1);
            case OVAL -> g2.drawOval(x1, y1, x2 - x1, y2 - y1);
            case FILL_RECT -> {
                g2.setColor(new Color(0, 0, 0, 40));
                g2.fillRect(x1, y1, x2 - x1, y2 - y1);
                g2.setColor(Color.DARK_GRAY);
                g2.drawRect(x1, y1, x2 - x1, y2 - y1);
            }
            case FILL_OVAL -> {
                g2.setColor(new Color(0, 0, 0, 40));
                g2.fillOval(x1, y1, x2 - x1, y2 - y1);
                g2.setColor(Color.DARK_GRAY);
                g2.drawOval(x1, y1, x2 - x1, y2 - y1);
            }
            case TRIANGLE -> {
                int midX = (x1 + x2) / 2;
                int[] xs = { midX, x1, x2 };
                int[] ys = { y1, y2, y2 };
                g2.drawPolygon(xs, ys, 3);
            }
        }

        g2.dispose();
    }
}
