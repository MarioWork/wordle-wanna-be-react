import styled from 'styled-components';
import { LetterResultUtil } from '@app-types/utility';
import { MAX_GUESSES, WORD_LENGTH } from '../gameReducer';
import { getLetterResults } from '../guessUtils';

const RESULT_LABELS = {
  [LetterResultUtil.RIGHT_SPOT]: 'right spot',
  [LetterResultUtil.WRONG_SPOT]: 'wrong spot',
  [LetterResultUtil.NOT_IN_WORD]: 'not in the word',
};

type Props = {
  word: string;
  guesses: string[];
  currentGuess: string;
};

function GuessGrid({ word, guesses, currentGuess }: Props) {
  const rows = Array.from({ length: MAX_GUESSES }, (_, rowIndex) => {
    const isSubmitted = rowIndex < guesses.length;
    const letters = isSubmitted ? guesses[rowIndex] : currentGuess;
    const results = isSubmitted ? getLetterResults(letters, word) : [];

    return Array.from({ length: WORD_LENGTH }, (_, index) => ({
      letter: rowIndex <= guesses.length ? (letters[index] ?? '') : '',
      result: results.at(index),
    }));
  });

  return (
    <Grid role="group" aria-label="Guesses">
      {rows.map((cells, rowIndex) =>
        cells.map(({ letter, result }, index) => (
          <Cell
            key={`${rowIndex}-${index}`}
            $result={result}
            role={letter ? 'img' : undefined}
            aria-label={result ? `${letter}, ${RESULT_LABELS[result]}` : letter || undefined}
          >
            {letter}
          </Cell>
        )),
      )}
    </Grid>
  );
}

const CELL_COLORS = {
  [LetterResultUtil.RIGHT_SPOT]: 'var(--color-right-spot)',
  [LetterResultUtil.WRONG_SPOT]: 'var(--color-wrong-spot)',
  [LetterResultUtil.NOT_IN_WORD]: 'var(--color-not-in-word)',
};

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(${WORD_LENGTH}, 3em);
  grid-auto-rows: 3em;
  gap: 5px;
`;

const Cell = styled.div<{ $result?: LetterResultUtil }>`
  display: flex;
  justify-content: center;
  align-items: center;
  border: 1px solid #000;
  background-color: ${({ $result }) => ($result ? CELL_COLORS[$result] : 'var(--color-key)')};
  color: ${({ $result }) => ($result === LetterResultUtil.RIGHT_SPOT ? '#fff' : '#000')};
  font-weight: bold;
`;

export default GuessGrid;
