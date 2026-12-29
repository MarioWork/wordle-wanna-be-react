import styled from 'styled-components';

const Button = styled.button`
  border: none;
  border-radius: 15px;
  background-color: var(--color-key);
  color: #000;
  font: inherit;
  font-weight: bold;
  padding: 1em;
  cursor: pointer;

  &:hover {
    background-color: var(--color-key-hover);
  }

  &:focus-visible {
    outline: 3px solid var(--color-page);
    outline-offset: 1px;
  }
`;

export default Button;
