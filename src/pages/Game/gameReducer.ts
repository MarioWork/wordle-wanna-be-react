export const WORD_LENGTH = 5;
export const MAX_GUESSES = 6;

export type GameState = {
  word: string;
  guesses: string[];
  currentGuess: string;
};

export type GameAction =
  | { type: 'addLetter'; letter: string }
  | { type: 'removeLetter' }
  | { type: 'submit' }
  | { type: 'restart'; word: string };

export function createGame(word: string): GameState {
  return { word, guesses: [], currentGuess: '' };
}

export function hasWonGame({ word, guesses }: GameState): boolean {
  return guesses.at(-1) === word;
}

export function isGameFinished(state: GameState): boolean {
  return hasWonGame(state) || state.guesses.length === MAX_GUESSES;
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  if (action.type === 'restart') return createGame(action.word);
  if (isGameFinished(state)) return state;

  const { guesses, currentGuess } = state;

  switch (action.type) {
    case 'addLetter':
      // In a full row, a new letter replaces the last one.
      return { ...state, currentGuess: currentGuess.slice(0, WORD_LENGTH - 1) + action.letter.toUpperCase() };
    case 'removeLetter':
      return { ...state, currentGuess: currentGuess.slice(0, -1) };
    case 'submit':
      return currentGuess.length === WORD_LENGTH
        ? { ...state, guesses: [...guesses, currentGuess], currentGuess: '' }
        : state;
  }
}
