var words = [
  'bananas',
  'grapes',
  'carousel',
  'milkshake',
  'javascript',
  'limousine',
  'chocolate',
  'programming',
  'meatloaf',
  'ukulele',
  'mango'
]

// Vars and arrays for displayedWord & incorrectLetters
var currentWord = ''
var displayedWord = []
var incorrectLetters = []
var remainingGuesses = 10
var wins = 0
var losses = 0
var previousWord = ''

// Element assignments
var wordEl = document.getElementById('word-to-guess')
var previousWordEl = document.getElementById('previous-word')
var incorrectLettersEl = document.getElementById('incorrect-letters')
var remainingGuessesEl = document.getElementById('remaining-guesses')
var winsEl = document.getElementById('wins')
var lossesEl = document.getElementById('losses')

// New Game function
function startNewGame() {
  currentWord = words[Math.floor(Math.random() * words.length)]
  displayedWord = Array(currentWord.length).fill('_')
  incorrectLetters = []
  remainingGuesses = 10

  wordEl.textContent = displayedWord.join('')
  incorrectLettersEl.textContent = ''
  remainingGuessesEl.textContent = remainingGuesses
}

startNewGame()

document.addEventListener('keydown', function (event) {
  var letter = event.key.toLowerCase()

  // Ignore non-letter keys & repeated incorrect guess keys
  if (!/^[a-z]$/.test(letter)) {
    return;
  }

  if (
    displayedWord.includes(letter) ||
    incorrectLetters.includes(letter)
  ) {
    return;
  }

  if (currentWord.includes(letter)) {
    for (var i = 0; i < currentWord.length; i++) {
      if (currentWord[i] === letter) {
        displayedWord[i] = letter
      }
    }

    wordEl.textContent = displayedWord.join('')

    // Winning condition (increment Wins & restart new game round)
    if (!displayedWord.includes('_')) {
      wins++;
      winsEl.textContent = wins
      previousWord = currentWord
      previousWordEl.textContent = previousWord;
      startNewGame()
    }

    // Add letter to incorrectLetters and reduce remaining guesses by 1
  } else {
    incorrectLetters.push(letter)
    remainingGuesses--

    incorrectLettersEl.textContent = incorrectLetters.join(', ')
    remainingGuessesEl.textContent = remainingGuesses

    // Losing condition (increment Losses & restart new game round)
    if (remainingGuesses === 0) {
      losses++
      lossesEl.textContent = losses
      previousWord = currentWord
      // Move completed word to previous-word
      previousWordEl.textContent = previousWord
      startNewGame()
    }
  }
})