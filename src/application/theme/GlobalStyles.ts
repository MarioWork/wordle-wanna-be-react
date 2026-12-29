import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  :root {
    --color-page: #2b3a55;
    --color-card: #f2e5e5;
    --color-key: #cbcbcb;
    --color-key-hover: #ababab;
    --color-right-spot: #0a7029;
    --color-wrong-spot: #fede00;
    --color-not-in-word: #929292;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    background-color: var(--color-page);
    color: var(--color-page);
    font-family: 'Roboto', sans-serif;
  }
`;

export default GlobalStyles;
