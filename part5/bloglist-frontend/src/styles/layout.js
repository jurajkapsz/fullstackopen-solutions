import styled from "styled-components";

export const PageLayout = styled.div`
  position: relative;
  margin: 0 auto;
  max-width: 800px;
`;

export const PageHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 30px;
  background-color: #5f3ccc;
  color: #ffffff;
  border-radius: 9px;

  ul {
    display: flex;
    gap: 30px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  a {
    display: inline-block;
    padding: 8px 0;
    color: inherit;
    text-decoration: none;

    &:visited {
      color: inherit;
    }
  }

  button {
    padding: 8px 0;
    border: 0 none;
    background-color: transparent;
    color: inherit;
    cursor: pointer;
  }
`;

export const PageLogo = styled.div`
  font-weight: 700;
  font-size: 1.6rem;
`;

export const PageContent = styled.main`
  padding: 30px;
`;
