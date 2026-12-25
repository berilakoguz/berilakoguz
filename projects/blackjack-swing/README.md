# Blackjack in Java

**Joint project by [Beril Akoğuz](https://github.com/berilakoguz) and [Emre Yel](https://github.com/EmreYel141202).**

A desktop card game with configurable deck count, dealer rules, splitting, doubling and local high scores.

![Blackjack in Java running on the desktop](docs/preview.png)

## Play a round

Choose **Settings** to adjust the rules. Start a new game with a display name, place a bet using virtual chips, and play the hand. Scores are stored locally in highscores.csv.

The [game engine](src/com/blackjack/engine/GameEngine.java) owns the turn state, permitted actions and settlement. Swing panels handle navigation, while the [persistence layer](src/com/blackjack/persistence) handles the score table.

## Run with JDK 17 or later

```sh
javac -encoding UTF-8 -d out @sources.txt
java -cp out com.blackjack.app.AppMain
```
