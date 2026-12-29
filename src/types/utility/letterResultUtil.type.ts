export const LetterResultUtil = {
  RIGHT_SPOT: 'rightSpot',
  WRONG_SPOT: 'wrongSpot',
  NOT_IN_WORD: 'notInWord',
} as const;

export type LetterResultUtil = (typeof LetterResultUtil)[keyof typeof LetterResultUtil];
