package drawingapp;

import java.awt.Color;
import java.awt.Graphics;

public abstract class MyShape {
    private int x1, y1, x2, y2;
    private Color color;
    private int strokeWidth = 2;

    public MyShape(int x1, int y1, int x2, int y2, Color color) {
        this.x1 = x1; this.y1 = y1; this.x2 = x2; this.y2 = y2;
        this.color = color;
    }

    public int getX1() { return x1; }
    public int getY1() { return y1; }
    public int getX2() { return x2; }
    public int getY2() { return y2; }
    public Color getColor() { return color; }
    public int getStrokeWidth() { return strokeWidth; }

    public void setX1(int x1) { this.x1 = x1; }
    public void setY1(int y1) { this.y1 = y1; }
    public void setX2(int x2) { this.x2 = x2; }
    public void setY2(int y2) { this.y2 = y2; }
    public void setColor(Color color) { this.color = color; }
    public void setStrokeWidth(int strokeWidth) { this.strokeWidth = Math.max(1, strokeWidth); }

    public abstract void draw(Graphics g);

    protected int left() { return Math.min(x1, x2); }
    protected int top() { return Math.min(y1, y2); }
    protected int width() { return Math.abs(x2 - x1); }
    protected int height() { return Math.abs(y2 - y1); }
}
