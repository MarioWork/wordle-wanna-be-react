import { LetterResultUtil } from '@app-types/utility';

export function getLetterResults(guess: string, word: string): LetterResultUtil[] {
  const guessLetters = [...guess];
  const wordLetters = [...word];
  const unmatchedLetters = wordLetters.filter((letter, index) => letter !== guessLetters[index]);

  return guessLetters.map((letter, index) => {
    if (letter === wordLetters[index]) return LetterResultUtil.RIGHT_SPOT;

    const unmatchedIndex = unmatchedLetters.indexOf(letter);
    if (unmatchedIndex === -1) return LetterResultUtil.NOT_IN_WORD;

    // Each letter of the word counts once, so a repeated letter in the guess is not coloured twice.
    unmatchedLetters.splice(unmatchedIndex, 1);
    return LetterResultUtil.WRONG_SPOT;
  });
}
