import { createGlobalStyle } from 'styled-components';
import {
  primaryGreen,
  secondaryWhite,
  primaryShade,
  secondaryShade,
  primaryHover,
  secondaryHover,
  creditCardSecondary,
} from './colors';

const GlobalStyles = createGlobalStyle`
html,
body {
  box-sizing: border-box;
  padding: 0;
  margin: 0;
  font-family: 'STIX Two Text', serif;
  overflow-x: hidden;
}

a {
  color: inherit;
  text-decoration: none;
}

*, *::before, *::after {
  box-sizing: inherit;
}
`;

const mainTheme = {
  colors: {
    primary: primaryGreen,
    secondary: secondaryWhite,
    primaryShade,
    secondaryShade,
    primaryHover,
    secondaryHover,
    creditCardSecondary,
  },
};

export { GlobalStyles, mainTheme };
