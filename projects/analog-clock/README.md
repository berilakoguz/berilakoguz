# Analog Clock

**Joint project by [Beril Akoğuz](https://github.com/berilakoguz) and [Emre Yel](https://github.com/EmreYel141202).**

A resizable Java Swing clock that converts local time into hand positions using polar coordinates.

![Analog Clock running on the desktop](docs/preview.png)

Resize the window and watch the tick marks and hands scale with the available space. The [clock panel](src/analogclock/ClockPanel.java) samples local time on each repaint. A shared [hand abstraction](src/analogclock/ClockHand.java) separates drawing geometry from time calculations.

## Run with JDK 17 or later

```sh
javac -encoding UTF-8 -d out @sources.txt
java -cp out analogclock.ClockFrame
```
