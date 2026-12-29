import { useEffect } from 'react';

type KeyboardHandlers = {
  onLetter: (letter: string) => void;
  onDelete: () => void;
  onSubmit: () => void;
};

export function usePhysicalKeyboard({ onLetter, onDelete, onSubmit }: KeyboardHandlers) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      // Browser shortcuts such as Ctrl+R are not letters.
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      if (/^[a-z]$/i.test(event.key)) onLetter(event.key);
      if (event.key === 'Backspace') onDelete();
      // Enter on a focused button already presses that button.
      if (event.key === 'Enter' && !(event.target instanceof HTMLButtonElement)) {
        // Without this, the same key press would also hit Restart when the end card opens and takes the focus.
        event.preventDefault();
        onSubmit();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onLetter, onDelete, onSubmit]);
}
