import styles from "./Notification.module.css";

const Notification = ({ message }) => {
  const { text, status = "info" } = message;
  const role = status === "error" ? "alert" : "status";

  return (
    <div
      className={text ? `${styles.toast} ${styles[status]}` : ""}
      role={role}
    >
      {text}
    </div>
  );
};

export default Notification;
