import styled from "styled-components";

export const BlogList = styled.ul`
  padding-left: 30px;

  li {
    margin: 15px 0;
  }
`;

export const BlogDetail = styled.article`
  header {
    margin-bottom: 25px;
  }

  footer {
    display: flex;
    align-items: center;
    gap: 20px;
    margin-top: 25px;
  }
`;
