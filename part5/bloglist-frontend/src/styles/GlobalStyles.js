import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  :focus-visible {
    outline: 2px solid #f58d60;
    outline-offset: 3px;
  }

  body {
    margin: 0;
    padding: 15px;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    background-color: #ffffff;
    color: #282828;
  }

  h1 {
    font-weight: 400;
  }

  input, textarea, button {
    font-family: inherit;
    font-size: inherit;
  }
`;

export default GlobalStyles;
