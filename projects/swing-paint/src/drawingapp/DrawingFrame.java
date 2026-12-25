package drawingapp;

import javax.swing.*;
import javax.swing.border.TitledBorder;
import java.awt.*;
import java.io.File;
import java.util.List;

public class DrawingFrame extends JFrame {

    private final JLabel statusBar = new JLabel("Ready");
    private final DrawingPanel drawingPanel = new DrawingPanel(statusBar);

  
    private final ButtonGroup toolGroup = new ButtonGroup();
    private final ButtonGroup shapeGroup = new ButtonGroup();

    public DrawingFrame() {
        super("CS2001 - Simple Drawing Application");

        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setSize(1200, 720);
        setLocationRelativeTo(null);
        setLayout(new BorderLayout());

        add(buildRibbon(), BorderLayout.NORTH);
        add(drawingPanel, BorderLayout.CENTER);

        statusBar.setBorder(BorderFactory.createEmptyBorder(6, 10, 6, 10));
        add(statusBar, BorderLayout.SOUTH);
    }

    private JPanel buildRibbon() {
        JPanel ribbon = new JPanel(new GridBagLayout());
        ribbon.setBorder(BorderFactory.createEmptyBorder(6, 6, 6, 6));

        GridBagConstraints gc = new GridBagConstraints();
        gc.gridy = 0;
        gc.insets = new Insets(0, 8, 0, 8);
        gc.fill = GridBagConstraints.HORIZONTAL;
        gc.weighty = 0;
        gc.anchor = GridBagConstraints.WEST;

       
        gc.gridx = 0;
        gc.weightx = 0.0;
        ribbon.add(buildToolsGroup(), gc);

       
        gc.gridx = 1;
        gc.weightx = 0.0;
        ribbon.add(buildShapesGroup(), gc);

        
        gc.gridx = 2;
        gc.weightx = 0.0;
        ribbon.add(buildSizeGroup(), gc);

    
        gc.gridx = 3;
        gc.weightx = 1.0;                 
        gc.fill = GridBagConstraints.BOTH; 
        ribbon.add(buildColorsGroup(), gc);

       
        gc.gridx = 4;
        gc.weightx = 0.0;
        gc.fill = GridBagConstraints.HORIZONTAL;
        ribbon.add(buildActionsGroup(), gc);

        return ribbon;
    }

  
    private JPanel buildToolsGroup() {
        JPanel p = new JPanel(new GridLayout(2, 2, 6, 6));
        p.setBorder(new TitledBorder("Tools"));
        p.setPreferredSize(new Dimension(190, 95)); 

        JToggleButton pencil = makeToolToggle("Pencil", ToolType.PENCIL);
        JToggleButton brush  = makeToolToggle("Brush", ToolType.BRUSH);
        JToggleButton bg     = makeToolToggle("Background", ToolType.BACKGROUND);
        JToggleButton eraser = makeToolToggle("Eraser", ToolType.ERASER);

        toolGroup.add(pencil);
        toolGroup.add(brush);
        toolGroup.add(bg);
        toolGroup.add(eraser);

        p.add(pencil);
        p.add(brush);
        p.add(bg);
        p.add(eraser);

        return p;
    }

    private JToggleButton makeToolToggle(String text, ToolType tool) {
        JToggleButton b = new JToggleButton(text);
        b.setFocusPainted(false);

        b.addActionListener(e -> {
           
            shapeGroup.clearSelection();

            if (tool == ToolType.BACKGROUND) {
                Color chosen = JColorChooser.showDialog(
                        DrawingFrame.this,
                        "Choose Background Color",
                        drawingPanel.getBackgroundColor()
                );
                if (chosen != null) {
                    drawingPanel.setBackgroundColor(chosen);
                }

              
                toolGroup.clearSelection();
                drawingPanel.setSelectedTool(ToolType.SHAPE);
                return;
            }

            drawingPanel.setSelectedTool(tool);
        });

        return b;
    }


    private JPanel buildShapesGroup() {
        JPanel p = new JPanel(new GridLayout(2, 3, 8, 6));
        p.setBorder(new TitledBorder("Shapes"));
        p.setPreferredSize(new Dimension(250, 95));

        addShapeToggle(p, "Line",     ShapeType.LINE, true);
        addShapeToggle(p, "Rect",     ShapeType.RECT, false);
        addShapeToggle(p, "Oval",     ShapeType.OVAL, false);
        addShapeToggle(p, "FillRect", ShapeType.FILL_RECT, false);
        addShapeToggle(p, "FillOval", ShapeType.FILL_OVAL, false);
        addShapeToggle(p, "Triangle", ShapeType.TRIANGLE, false);

        return p;
    }

    private void addShapeToggle(JPanel parent, String text, ShapeType type, boolean selected) {
        JToggleButton btn = new JToggleButton(text, new ShapeIcon(type, 18, 18), selected);
        btn.setHorizontalAlignment(SwingConstants.LEFT);
        btn.setFocusPainted(false);

        shapeGroup.add(btn);
        parent.add(btn);

        btn.addActionListener(e -> {
         
            toolGroup.clearSelection();
            drawingPanel.setSelectedShape(type);
        });
    }


    private JPanel buildSizeGroup() {
        JPanel p = new JPanel(new BorderLayout(8, 6));
        p.setBorder(new TitledBorder("Size"));
        p.setPreferredSize(new Dimension(220, 95));

        JSlider slider = new JSlider(1, 12, 3);
        slider.setPaintTicks(true);
        slider.setPaintLabels(true);
        slider.setMajorTickSpacing(11);
        slider.setMinorTickSpacing(1);

        slider.addChangeListener(e -> drawingPanel.setStrokeWidth(slider.getValue()));
        p.add(slider, BorderLayout.CENTER);

        return p;
    }


    private JPanel buildColorsGroup() {
        JPanel p = new JPanel(new BorderLayout(14, 8));
        p.setBorder(new TitledBorder("Colors"));

 
        JButton colorPreview = new JButton("1");
        colorPreview.setPreferredSize(new Dimension(62, 62));
        colorPreview.setFocusPainted(false);
        colorPreview.setOpaque(true);
        colorPreview.setContentAreaFilled(true);
        colorPreview.setBorder(BorderFactory.createLineBorder(Color.BLACK, 2));
        colorPreview.setHorizontalAlignment(SwingConstants.CENTER);

       
        colorPreview.setBackground(drawingPanel.getColor1());
        updatePreviewTextColor(colorPreview, drawingPanel.getColor1());

        colorPreview.addActionListener(e -> {
            Color chosen = JColorChooser.showDialog(
                    DrawingFrame.this,
                    "Choose Color",
                    drawingPanel.getColor1()
            );
            if (chosen != null) {
                drawingPanel.setColor1(chosen);
                colorPreview.setBackground(chosen);
                updatePreviewTextColor(colorPreview, chosen);
            }
        });

      
        JPanel swatches = new JPanel(new GridLayout(1, 5, 10, 6));
        List<Color> palette5 = List.of(
                new Color(34, 154, 58),
                new Color(214, 44, 44),
                new Color(74, 160, 255),
                new Color(255, 226, 74),
                new Color(47, 47, 47)
        );

        for (Color c : palette5) {
            JButton sw = new JButton();
            sw.setPreferredSize(new Dimension(28, 28));
            sw.setBackground(c);
            sw.setOpaque(true);
            sw.setContentAreaFilled(true);
            sw.setBorder(BorderFactory.createLineBorder(Color.DARK_GRAY, 2));
            sw.setFocusPainted(false);
            sw.setText("");

            sw.addActionListener(e -> {
                drawingPanel.setColor1(c);
                colorPreview.setBackground(c);
                updatePreviewTextColor(colorPreview, c);
            });

            swatches.add(sw);
        }

        JButton moreColors = new JButton("More colors...");
        moreColors.setFocusPainted(false);
        moreColors.setPreferredSize(new Dimension(260, 36));
        moreColors.addActionListener(e -> {
            Color chosen = JColorChooser.showDialog(
                    DrawingFrame.this,
                    "More colors...",
                    drawingPanel.getColor1()
            );
            if (chosen != null) {
                drawingPanel.setColor1(chosen);
                colorPreview.setBackground(chosen);
                updatePreviewTextColor(colorPreview, chosen);
            }
        });

        JPanel right = new JPanel(new BorderLayout(0, 8));
        right.add(swatches, BorderLayout.NORTH);

        JPanel moreWrap = new JPanel(new FlowLayout(FlowLayout.LEFT, 0, 0));
        moreWrap.add(moreColors);
        right.add(moreWrap, BorderLayout.CENTER);

        p.add(colorPreview, BorderLayout.WEST);
        p.add(right, BorderLayout.CENTER);

        return p;
    }

    private void updatePreviewTextColor(JButton preview, Color c) {
        int brightness = (c.getRed() * 299 + c.getGreen() * 587 + c.getBlue() * 114) / 1000;
        preview.setForeground(brightness < 128 ? Color.WHITE : Color.BLACK);
    }


    private JPanel buildActionsGroup() {
        JPanel p = new JPanel(new GridLayout(3, 1, 6, 6));
        p.setBorder(new TitledBorder("Actions"));
        p.setPreferredSize(new Dimension(170, 95));

        JButton clear = new JButton("Clear");
        clear.addActionListener(e -> drawingPanel.clearAll());

        JButton undo = new JButton("Undo");
        undo.addActionListener(e -> drawingPanel.undo());

        JButton save = new JButton("Save PNG");
        save.addActionListener(e -> saveCanvasAsPng());

        p.add(clear);
        p.add(undo);
        p.add(save);

        return p;
    }

    private void saveCanvasAsPng() {
        JFileChooser chooser = new JFileChooser();
        chooser.setDialogTitle("Save Drawing As PNG");
        chooser.setSelectedFile(new File("drawing.png"));

        int result = chooser.showSaveDialog(this);
        if (result != JFileChooser.APPROVE_OPTION) return;

        File file = chooser.getSelectedFile();
        if (!file.getName().toLowerCase().endsWith(".png")) {
            file = new File(file.getAbsolutePath() + ".png");
        }

        try {
            java.awt.image.BufferedImage img = new java.awt.image.BufferedImage(
                    drawingPanel.getWidth(),
                    drawingPanel.getHeight(),
                    java.awt.image.BufferedImage.TYPE_INT_ARGB
            );

            Graphics2D g2 = img.createGraphics();
            drawingPanel.paint(g2);
            g2.dispose();

            javax.imageio.ImageIO.write(img, "png", file);
            JOptionPane.showMessageDialog(this, "Saved: " + file.getAbsolutePath());
        } catch (Exception ex) {
            JOptionPane.showMessageDialog(this, "Save failed: " + ex.getMessage(),
                    "Error", JOptionPane.ERROR_MESSAGE);
        }
    }
}
