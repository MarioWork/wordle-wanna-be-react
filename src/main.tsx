import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import GlobalStyles from '@application/theme/GlobalStyles';
import Game from '@pages/Game';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GlobalStyles />
    <Game />
  </StrictMode>,
);
