import styled from "styled-components";

export const Toast = styled.div`
  position: absolute;
  right: 0;
  z-index: 10;
  margin: 20px 0;
  padding: 10px 27px 10px 12px;
  max-width: 450px;
  border: 1px solid rgba(0, 0, 0, 0.2);
  border-radius: 7px;
  border-top-right-radius: 0;
  box-shadow: 1px 2px 5px rgba(78, 78, 78, 0.5);
  background-color: ${({ $status }) => {
    const colors = {
      success: "#baf2d8",
      info: "#b4e1ff",
      error: "#ffb5a7",
    };

    return colors[$status] || "#d3d3d3";
  }};

  &:empty {
    opacity: 0;
    pointer-events: none;
  }
`;
