import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
:root {
  --primary-color: #YOUR_COLOR_1; // First main color from your logo
  --secondary-color: #YOUR_COLOR_2; // Second main color from your logo
  --accent-color: #YOUR_COLOR_3; // Accent color from your logo
  // ... rest of the styles remain same
}

  body {
    background-color: var(--white);
    color: var(--text-dark);
    margin: 0;
    padding: 0;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  button {
    cursor: pointer;
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
  }
`;