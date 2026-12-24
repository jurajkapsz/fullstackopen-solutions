import styled from "styled-components";

export const Button = styled.button`
  padding: 10px 14px;
  border: ${({ $style }) => {
    const colors = {
      info: "#3055a5",
      alert: "#ae0e0e",
    };

    return $style?.invert
      ? `2px solid ${colors[$style.color] || "#257a17"}`
      : "0 none";
  }};
  border-radius: 5px;
  background-color: ${({ $style }) => {
    if ($style?.invert) return "#ffffff";

    const colors = {
      info: "#3055a5",
      alert: "#ae0e0e",
    };

    return colors[$style?.color] || "#257a17";
  }};
  color: ${({ $style }) => {
    const colors = {
      info: "#3055a5",
      alert: "#ae0e0e",
    };

    return $style?.invert ? colors[$style?.color] : "#ffffff";
  }};
  text-transform: uppercase;
  cursor: pointer;
`;

export const Input = styled.input`
  width: 100%;
  max-width: 300px;
  margin: 5px 0;
  padding: 8px;
  border: 1px solid #6c6c6c;
  border-radius: 5px;
`;
