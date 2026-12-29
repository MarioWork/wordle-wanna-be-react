import { useEffect, useRef } from 'react';
import styled from 'styled-components';
import Button from './Button';

type Props = {
  word: string;
  hasWon: boolean;
  onRestart: () => void;
  onClose: () => void;
};

function EndCard({ word, hasWon, onRestart, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  return (
    <Dialog ref={dialogRef} aria-labelledby="end-card-title" onClose={onClose}>
      <h2 id="end-card-title">{hasWon ? 'Congratulations, you win!' : 'Better luck next time!'}</h2>
      <p>
        The word was <strong>{word}</strong>
      </p>
      <Actions>
        <Button type="button" onClick={onRestart}>
          Restart
        </Button>
        <Button type="button" onClick={onClose}>
          Close
        </Button>
      </Actions>
    </Dialog>
  );
}

const Dialog = styled.dialog`
  width: min(500px, calc(100% - 2em));
  margin: 4em auto auto;
  padding: 2.5em 1.5em;
  border: none;
  border-radius: 20px;
  background-color: var(--color-card);
  color: inherit;
  text-align: center;
  box-shadow: 0 3px 20px rgb(0 0 0 / 24%);

  &::backdrop {
    background-color: rgb(128 128 128 / 64%);
  }

  p {
    margin: 1em 0 1.5em;
  }
`;

const Actions = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;

  button {
    min-width: 100px;
  }
`;

export default EndCard;
