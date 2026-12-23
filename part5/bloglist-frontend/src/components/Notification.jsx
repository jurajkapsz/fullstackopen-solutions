import { Toast } from "../styles/notification";

const Notification = ({ message }) => {
  return (
    <Toast
      aria-live="polite"
      aria-atomic="true"
      $status={message?.status || "info"}
    >
      {message?.text}
    </Toast>
  );
};

export default Notification;
