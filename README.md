# com6338-3-3-shine-katherine
# Word Guessing Game

In this assignment, you will create a word guess game using JavaScript. The game will track wins, losses, incorrect guesses, and remaining attempts.

To complete the assignment, you will edit the provided starter project in the index.js file. DO NOT edit the index.html file. Your program should:

- Select a random word from the provided words array when the page loads.
- Display the word as underscores in the #word-to-guess element.
- Display 10 remaining guesses in the #remaining-guesses element.
- When the user presses a letter key:
 - If correct, reveal all instances of that letter in the displayed word.
 - If incorrect, add the letter to #incorrect-letters and reduce remaining guesses by one.
- Ignore non-letter keys or repeated guesses.
- When the user guesses the word or runs out of guesses:
- Increment the Wins or Losses counter.
- Move the completed word to #previous-word.
- Start a new game with a new random word and reset incorrect letters and remaining guesses.
- Pass all automated tests.