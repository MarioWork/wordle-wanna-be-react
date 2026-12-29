import type { GameState } from './gameReducer';
import { createGame, gameReducer, hasWonGame, isGameFinished } from './gameReducer';

function type(state: GameState, letters: string): GameState {
  return [...letters].reduce((nextState, letter) => gameReducer(nextState, { type: 'addLetter', letter }), state);
}

function guess(state: GameState, letters: string): GameState {
  return gameReducer(type(state, letters), { type: 'submit' });
}

describe('gameReducer', () => {
  it('replaces the last letter when the row is full', () => {
    expect(type(createGame('CARDS'), 'breadx').currentGuess).toBe('BREAX');
  });

  it('removes the last letter', () => {
    expect(gameReducer(type(createGame('CARDS'), 'br'), { type: 'removeLetter' }).currentGuess).toBe('B');
  });

  it('ignores a guess that is too short', () => {
    const state = type(createGame('CARDS'), 'card');

    expect(gameReducer(state, { type: 'submit' })).toBe(state);
  });

  it('is won by guessing the word, and then ignores more letters', () => {
    const state = guess(createGame('CARDS'), 'cards');

    expect(hasWonGame(state)).toBe(true);
    expect(isGameFinished(state)).toBe(true);
    expect(type(state, 'a')).toBe(state);
  });

  it('is lost after six wrong guesses', () => {
    const almostLost = Array.from({ length: 5 }).reduce<GameState>(
      (state) => guess(state, 'bread'),
      createGame('CARDS'),
    );
    expect(isGameFinished(almostLost)).toBe(false);

    const lost = guess(almostLost, 'bread');
    expect(isGameFinished(lost)).toBe(true);
    expect(hasWonGame(lost)).toBe(false);
  });

  it('is won by guessing the word on the last try', () => {
    const almostLost = Array.from({ length: 5 }).reduce<GameState>(
      (state) => guess(state, 'bread'),
      createGame('CARDS'),
    );

    expect(hasWonGame(guess(almostLost, 'cards'))).toBe(true);
  });

  it('starts an empty game with the new word on restart', () => {
    const state = guess(createGame('CARDS'), 'cards');

    expect(gameReducer(state, { type: 'restart', word: 'BREAD' })).toEqual(createGame('BREAD'));
  });
});
