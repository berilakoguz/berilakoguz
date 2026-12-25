# Swing Paint

**Joint project by [Beril Akoğuz](https://github.com/berilakoguz) and [Emre Yel](https://github.com/EmreYel141202).**

A Java2D drawing application with freehand strokes, geometric shapes, color controls, undo and PNG export.

![Swing Paint running on the desktop](docs/preview.png)

## Try the canvas

Build a scene using filled rectangles and ovals, then draw details with the line tool. Change the brush width, undo the last shape and export a PNG. The preview above was drawn through the same canvas controls.

The [drawing panel](src/drawingapp/DrawingPanel.java) handles mouse events and previews the current gesture before committing it. [DrawingFrame](src/drawingapp/DrawingFrame.java) connects the tools, palette and file chooser. Individual shapes implement their own rendering.

## Run with JDK 17 or later

```sh
javac -encoding UTF-8 -d out @sources.txt
java -cp out drawingapp.DrawingAppMain
```
