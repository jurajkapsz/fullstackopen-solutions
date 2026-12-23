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
    margin: 0 0 10px 0;
    font-weight: 400;
  }

  p {
    margin: 0 0 15px 0;
  }

  input, textarea, button {
    font-family: inherit;
    font-size: inherit;
  }

  a {
    color: #3055a5;
    text-underline-offset: 4px;

    &:visited {
      color: #3055a5;
    }
  }
`;

export default GlobalStyles;
