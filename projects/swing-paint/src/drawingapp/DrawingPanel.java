package drawingapp;

import javax.swing.*;
import java.awt.*;
import java.awt.event.*;
import java.util.ArrayList;

public class DrawingPanel extends JPanel implements MouseListener, MouseMotionListener {


    private final ArrayList<MyShape> shapes = new ArrayList<>();


    private MyShape previewShape = null;    
    private MyStroke previewStroke = null;   

    
    private ShapeType selectedShape = ShapeType.LINE;
    private ToolType selectedTool = ToolType.SHAPE;


    private Color color1 = Color.BLACK;           
    private Color backgroundColor = Color.WHITE;  
    private int strokeWidth = 3;                  

 
    private final JLabel statusBar;

    public DrawingPanel(JLabel statusBar) {
        this.statusBar = statusBar;

        setBackground(backgroundColor);
        setOpaque(true);

        addMouseListener(this);
        addMouseMotionListener(this);

        updateStatus(-1, -1);
    }



    public void setSelectedShape(ShapeType type) {
        if (type != null) {
            this.selectedShape = type;
            this.selectedTool = ToolType.SHAPE; // selecting shape implies shape tool
            updateStatus(-1, -1);
        }
    }

    public void setSelectedTool(ToolType tool) {
        if (tool != null) {
            this.selectedTool = tool;
            updateStatus(-1, -1);
        }
    }

    public void setColor1(Color c) {
        if (c != null) {
            this.color1 = c;
            updateStatus(-1, -1);
            repaint();
        }
    }

    public Color getColor1() {
        return color1;
    }

    public void setStrokeWidth(int w) {
        this.strokeWidth = Math.max(1, w);
        updateStatus(-1, -1);
    }

    public int getStrokeWidth() {
        return strokeWidth;
    }

    public void setBackgroundColor(Color c) {
        if (c != null) {
            this.backgroundColor = c;
            setBackground(backgroundColor);
            repaint();
            updateStatus(-1, -1);
        }
    }

    public Color getBackgroundColor() {
        return backgroundColor;
    }

    public void clearAll() {
        shapes.clear();
        previewShape = null;
        previewStroke = null;
        repaint();
        updateStatus(-1, -1);
    }

    public void undo() {
        if (!shapes.isEmpty()) {
            shapes.remove(shapes.size() - 1);
            repaint();
        }
        updateStatus(-1, -1);
    }



    private MyShape createShape(ShapeType type, int x1, int y1, int x2, int y2, Color c) {
        MyShape s = switch (type) {
            case LINE -> new MyLine(x1, y1, x2, y2, c);
            case RECT -> new MyRectangle(x1, y1, x2, y2, c);
            case OVAL -> new MyOval(x1, y1, x2, y2, c);
            case FILL_RECT -> new MyFilledRectangle(x1, y1, x2, y2, c);
            case FILL_OVAL -> new MyFilledOval(x1, y1, x2, y2, c);
            case TRIANGLE -> new MyTriangle(x1, y1, x2, y2, c);
        };
        s.setStrokeWidth(strokeWidth);
        return s;
    }

    private int toolStrokeWidthForFreehand() {
   
        return switch (selectedTool) {
            case PENCIL -> 2;
            case BRUSH -> 6;
            case ERASER -> 14;
            default -> 3;
        };
    }

    private Color toolColorForFreehand() {
 
        if (selectedTool == ToolType.ERASER) return backgroundColor;
        return color1;
    }

    private boolean isFreehandTool() {
        return selectedTool == ToolType.PENCIL
                || selectedTool == ToolType.BRUSH
                || selectedTool == ToolType.ERASER;
    }

    private void updateStatus(int x, int y) {
        if (statusBar == null) return;

        String pos = (x >= 0 && y >= 0) ? ("[" + x + ", " + y + "]  ") : "";
        statusBar.setText(
                pos +
                "Tool: " + selectedTool +
                "   Shape: " + selectedShape +
                "   Stroke: " + strokeWidth +
                "   Color1: rgb(" + color1.getRed() + "," + color1.getGreen() + "," + color1.getBlue() + ")" +
                "   BG: rgb(" + backgroundColor.getRed() + "," + backgroundColor.getGreen() + "," + backgroundColor.getBlue() + ")"
        );
    }

  

    @Override
    protected void paintComponent(Graphics g) {
        super.paintComponent(g);

        Graphics2D g2 = (Graphics2D) g.create();
        g2.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);

  
        for (MyShape s : shapes) {
            s.draw(g2);
        }

   
        if (previewShape != null) {
            Color base = previewShape.getColor();
            Color translucent = new Color(base.getRed(), base.getGreen(), base.getBlue(), 140);

            Color old = previewShape.getColor();
            previewShape.setColor(translucent);
            previewShape.draw(g2);
            previewShape.setColor(old);
        }

      
        if (previewStroke != null) {
            previewStroke.draw(g2);
        }

        g2.dispose();
    }

    @Override
    public void mousePressed(MouseEvent e) {
        int x = e.getX();
        int y = e.getY();
        updateStatus(x, y);

     
        if (isFreehandTool()) {
            previewStroke = new MyStroke(toolColorForFreehand());
            previewStroke.setStrokeWidth(toolStrokeWidthForFreehand());
            previewStroke.addPoint(x, y);
            repaint();
            return;
        }

        
        previewShape = createShape(selectedShape, x, y, x, y, color1);
        repaint();
    }

    @Override
    public void mouseDragged(MouseEvent e) {
        int x = e.getX();
        int y = e.getY();
        updateStatus(x, y);

        if (previewStroke != null) {
            previewStroke.addPoint(x, y);
            repaint();
            return;
        }

        if (previewShape != null) {
            previewShape.setX2(x);
            previewShape.setY2(y);
            previewShape.setStrokeWidth(strokeWidth);
            repaint();
        }
    }

    @Override
    public void mouseReleased(MouseEvent e) {
        int x = e.getX();
        int y = e.getY();
        updateStatus(x, y);

        if (previewStroke != null) {
            previewStroke.addPoint(x, y);
            shapes.add(previewStroke);
            previewStroke = null;
            repaint();
            return;
        }

        if (previewShape != null) {
            previewShape.setX2(x);
            previewShape.setY2(y);
            previewShape.setStrokeWidth(strokeWidth);

            shapes.add(previewShape);
            previewShape = null;
            repaint();
        }
    }

    @Override
    public void mouseMoved(MouseEvent e) {
        updateStatus(e.getX(), e.getY());
    }

    @Override public void mouseClicked(MouseEvent e) {}
    @Override public void mouseEntered(MouseEvent e) {}
    @Override public void mouseExited(MouseEvent e) { updateStatus(-1, -1); }
}
