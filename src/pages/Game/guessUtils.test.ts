import { LetterResultUtil } from '@app-types/utility';
import { getLetterResults } from './guessUtils';

const SHORT_NAMES = {
  [LetterResultUtil.RIGHT_SPOT]: 'G',
  [LetterResultUtil.WRONG_SPOT]: 'Y',
  [LetterResultUtil.NOT_IN_WORD]: '-',
};

describe('getLetterResults', () => {
  // G is green (right spot), Y is yellow (wrong spot), - is grey.
  it.each([
    { guess: 'CARDS', word: 'CARDS', expected: 'GGGGG', reason: 'every letter is right' },
    { guess: 'MOUTH', word: 'CARDS', expected: '-----', reason: 'no letter is in the word' },
    { guess: 'SCARD', word: 'CARDS', expected: 'YYYYY', reason: 'every letter is in another spot' },
    { guess: 'SASSY', word: 'CARDS', expected: 'YG---', reason: 'the word has one S and the guess has three' },
    { guess: 'LLAMA', word: 'APPLE', expected: 'Y-Y--', reason: 'only the first of two repeated letters counts' },
    { guess: 'GEESE', word: 'THESE', expected: '--GGG', reason: 'green spots use up the letter first' },
    { guess: 'ALLOY', word: 'LABEL', expected: 'YYY--', reason: 'the word also repeats the letter' },
  ])('gives $expected for $guess against $word: $reason', ({ guess, word, expected }) => {
    const results = getLetterResults(guess, word).map((result) => SHORT_NAMES[result]);

    expect(results.join('')).toBe(expected);
  });
});
