# Christmas Jeopardy

A Christmas Jeopardy party game that runs in any web browser. Each round deals a new board at random from a question bank, so you can play several rounds without repeats.

## Play

- **Online:** turn on GitHub Pages for this repo (see below) and open the link on the TV or laptop.
- **Offline:** download the repo and double-click `index.html`. No install or server needed.

## How a game works

1. Enter team names (2 to 6 teams) and pick how many categories (4 to 6) and Daily Doubles (0 to 2) you want.
   Check the categories you want, or leave them all unchecked for a random mix. Picked categories always make the board, open spots fill at random, and if you pick more than fit, rounds rotate through your picks. You can change the picks between rounds from **Menu**.
2. Click **Deal the first board.** The app picks categories and one clue per dollar value from the bank.
3. Click a dollar amount to open the clue. Mark teams right (✓) or wrong (✗); points add or subtract automatically. Press **Space** to show the answer and **Esc** to go back.
4. Played tiles go dark and show who got them.
5. Click **Final Jeopardy** when you're ready. Teams enter wagers, see the clue, and the app totals the final scores.
6. Pick **Next round, keep scores** or **Next round, scores to $0** for a fresh board.

The game saves itself in the browser, so a refresh won't lose your scores. The app also remembers which clues you've played and keeps them out of later rounds. When the bank is almost used up, it starts over. You can reset that history from **Menu**.

## The question bank

All questions live in [`questions.js`](questions.js). Right now it has 307 clues in 15 categories, with three or four clues at each value from $100 to $600, plus 11 Final Jeopardy clues.

Categories: Christmas Movies, Black Christmas Movies, R&B & Pop Christmas, Soul & Hip-Hop Holidays, Modern Holiday Hits, Finish the Title, Christmas TV Classics, Holiday TV Moments, Who Played Them?, Famous Christmas Quotes, Pop Culture Christmas, Santa & Crew, Deck the Halls, Christmas History, and Christmas by the Numbers.

To add a clue, add a line to a category:

```js
{ value: 300, clue: "This is the clue the host reads.", answer: "What is the answer?" },
```

To add a category, copy a whole category block and rename it. Every category needs at least one clue at each value ($100 to $600). More clues per value means more rounds before anything repeats.

After editing, check the file:

```sh
python3 tools/validate_bank.py
```

## Put it online with GitHub Pages

1. On GitHub, open the repo's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
3. After a minute, the game is live at `https://<your-username>.github.io/<repo-name>/`.

## Files

| File | What it does |
|---|---|
| `index.html` | The page |
| `styles.css` | The look |
| `app.js` | Game logic: dealing rounds, scoring, Daily Doubles, Final Jeopardy |
| `questions.js` | The question bank |
| `tools/validate_bank.py` | Checks the bank for mistakes |
