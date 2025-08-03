import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  body {
    background: ${({ theme }) => theme.background};
    color: ${({ theme }) => theme.text};
    font-family: ${({ theme }) => theme.font};
    transition: all 0.3s ease;
    margin: 0;
    padding: 0;
  }

  * {
    box-sizing: border-box;
  }

  main {
    padding: 5rem 1rem 2rem;
  }
`;
