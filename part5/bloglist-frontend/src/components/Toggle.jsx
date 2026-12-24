import { useState, useImperativeHandle } from "react";

const Toggle = ({ buttonLabel, children, ref }) => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => setIsVisible((prev) => !prev);

  useImperativeHandle(ref, () => ({ toggleVisibility }));

  if (isVisible) {
    return (
      <>
        {children}
        <p>
          <button onClick={() => setIsVisible(false)}>Cancel</button>
        </p>
      </>
    );
  }

  return (
    <p>
      <button onClick={() => setIsVisible(true)}>{buttonLabel}</button>
    </p>
  );
};

export default Toggle;
