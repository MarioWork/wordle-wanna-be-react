import { useState } from 'react';
import styled from 'styled-components';
import Button from './components/Button';
import EndCard from './components/EndCard';
import GuessGrid from './components/GuessGrid';
import VirtualKeyboard from './components/VirtualKeyboard';
import { useGame } from './hooks/useGame';
import { usePhysicalKeyboard } from './hooks/usePhysicalKeyboard';

function Game() {
  const [isEndCardClosed, setIsEndCardClosed] = useState(false);
  const { word, guesses, currentGuess, hasWon, isGameOver, addLetter, removeLetter, submitGuess, restart } = useGame();
  const keyHandlers = { onLetter: addLetter, onDelete: removeLetter, onSubmit: submitGuess };

  usePhysicalKeyboard(keyHandlers);

  function handleRestart() {
    restart();
    setIsEndCardClosed(false);
  }

  return (
    <Page>
      <Card>
        <h1>Wordle Wanna Be</h1>
        <GuessGrid word={word} guesses={guesses} currentGuess={currentGuess} />
        {isGameOver && isEndCardClosed ? (
          <Button type="button" onClick={handleRestart}>
            Restart
          </Button>
        ) : (
          <VirtualKeyboard {...keyHandlers} />
        )}
      </Card>
      {isGameOver && !isEndCardClosed ? (
        <EndCard word={word} hasWon={hasWon} onRestart={handleRestart} onClose={() => setIsEndCardClosed(true)} />
      ) : null}
    </Page>
  );
}

const Page = styled.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  min-height: 100dvh;
  padding: 4em 1em 1em;

  @media (max-width: 600px) {
    padding: 0.5em;
  }
`;

const Card = styled.main`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2em;
  width: 100%;
  max-width: 640px;
  padding: 3em;
  border-radius: 20px;
  background-color: var(--color-card);
  text-align: center;
  box-shadow: 0 3px 20px rgb(0 0 0 / 24%);

  @media (max-width: 600px) {
    padding: 1.5em 0.5em;
  }
`;

export default Game;
