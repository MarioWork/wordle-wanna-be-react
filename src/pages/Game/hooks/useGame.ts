import { useReducer } from 'react';
import { createGame, gameReducer, hasWonGame, isGameFinished } from '../gameReducer';
import { pickRandomWord } from '../wordUtils';

export function useGame() {
  const [state, dispatch] = useReducer(gameReducer, undefined, () => createGame(pickRandomWord()));

  return {
    ...state,
    hasWon: hasWonGame(state),
    isGameOver: isGameFinished(state),
    addLetter: (letter: string) => dispatch({ type: 'addLetter', letter }),
    removeLetter: () => dispatch({ type: 'removeLetter' }),
    submitGuess: () => dispatch({ type: 'submit' }),
    restart: () => dispatch({ type: 'restart', word: pickRandomWord(state.word) }),
  };
}
