import { render, screen, userEvent } from '@test-utils';
import Game from './Game';
import { pickRandomWord } from './wordUtils';

vi.mock('./wordUtils', () => ({ pickRandomWord: vi.fn() }));

describe('Game', () => {
  beforeEach(() => {
    // jsdom has no showModal yet.
    HTMLDialogElement.prototype.showModal = function showModal() {
      this.open = true;
    };
    vi.mocked(pickRandomWord).mockReset().mockReturnValueOnce('CARDS').mockReturnValue('BREAD');
  });

  it('colours a guess typed on the physical keyboard', async () => {
    render(<Game />);

    await userEvent.keyboard('coastt{Backspace}s{Enter}');

    expect(screen.getByRole('img', { name: 'C, right spot' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'O, not in the word' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'A, wrong spot' })).toBeInTheDocument();
  });

  it('plays with the on-screen keyboard', async () => {
    render(<Game />);

    for (const key of ['C', 'A', 'R', 'D', 'D', 'Delete', 'S', 'Enter']) {
      await userEvent.click(screen.getByRole('button', { name: key }));
    }

    expect(screen.getByRole('dialog', { name: 'Congratulations, you win!' })).toBeInTheDocument();
  });

  it('sends the guess with the Enter key after the last letter was clicked', async () => {
    render(<Game />);

    await userEvent.keyboard('card');
    await userEvent.click(screen.getByRole('button', { name: 'S' }));
    await userEvent.keyboard('{Enter}');

    expect(screen.getByRole('dialog')).toHaveTextContent('The word was CARDS');
  });

  it('ignores browser shortcuts', async () => {
    render(<Game />);

    await userEvent.keyboard('{Control>}r{/Control}');

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('shows the word after six wrong guesses and restarts with a new one', async () => {
    render(<Game />);

    await userEvent.keyboard('mouth{Enter}'.repeat(6));
    expect(screen.getByRole('dialog', { name: 'Better luck next time!' })).toHaveTextContent('CARDS');

    await userEvent.click(screen.getByRole('button', { name: 'Restart' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(pickRandomWord).toHaveBeenLastCalledWith('CARDS');

    await userEvent.keyboard('bread{Enter}');
    expect(screen.getByRole('dialog', { name: 'Congratulations, you win!' })).toBeInTheDocument();
  });

  it('can restart after the end card is closed', async () => {
    render(<Game />);

    await userEvent.keyboard('cards{Enter}');
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.getByRole('img', { name: 'S, right spot' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Restart' }));
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });
});
