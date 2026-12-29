import { pickRandomWord } from './wordUtils';

describe('pickRandomWord', () => {
  afterEach(() => vi.restoreAllMocks());

  it.each([0, 0.25, 0.5, 0.75, 0.999])('picks a five letter word when the random number is %d', (random) => {
    vi.spyOn(Math, 'random').mockReturnValue(random);

    expect(pickRandomWord()).toMatch(/^[A-Z]{5}$/);
  });

  it('does not pick the previous word again', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);

    const firstWord = pickRandomWord();

    expect(pickRandomWord(firstWord)).not.toBe(firstWord);
  });
});
