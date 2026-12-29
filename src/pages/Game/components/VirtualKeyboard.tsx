import type { MouseEvent } from 'react';
import styled from 'styled-components';
import Button from './Button';

const LETTER_ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

type Props = {
  onLetter: (letter: string) => void;
  onDelete: () => void;
  onSubmit: () => void;
};

// A clicked key must not take the focus: the Enter key would then press it again instead of sending the guess.
function keepFocus(event: MouseEvent) {
  event.preventDefault();
}

function VirtualKeyboard({ onLetter, onDelete, onSubmit }: Props) {
  return (
    <Keyboard role="group" aria-label="Keyboard" onMouseDown={keepFocus}>
      {LETTER_ROWS.map((letters, index) => {
        const isLastRow = index === LETTER_ROWS.length - 1;

        return (
          <Row key={letters}>
            {isLastRow ? <WideKey onClick={onSubmit}>Enter</WideKey> : null}
            {[...letters].map((letter) => (
              <Key key={letter} onClick={() => onLetter(letter)}>
                {letter}
              </Key>
            ))}
            {isLastRow ? <WideKey onClick={onDelete}>Delete</WideKey> : null}
          </Row>
        );
      })}
    </Keyboard>
  );
}

const Keyboard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100%;
`;

const Row = styled.div`
  display: flex;
  justify-content: center;
  gap: 5px;
`;

const Key = styled(Button).attrs({ type: 'button' })`
  flex: 0 1 3em;
  min-width: 0;
  height: 3em;
  padding: 0;

  @media (max-width: 600px) {
    border-radius: 8px;
  }
`;

const WideKey = styled(Key)`
  flex: 0 0 5em;

  @media (max-width: 600px) {
    flex-basis: 3.6em;
    font-size: 0.85em;
    height: auto;
  }
`;

export default VirtualKeyboard;
