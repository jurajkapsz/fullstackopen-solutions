import styles from "./Notification.module.css";

const Notification = ({ message }) => {
  return (
    <div
      className={`${styles.toast} ${styles[message?.status || "info"]}`}
      aria-live="polite"
      aria-atomic="true"
    >
      {message?.text}
    </div>
  );
};

export default Notification;
