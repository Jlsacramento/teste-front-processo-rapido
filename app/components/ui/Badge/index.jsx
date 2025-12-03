import styles from "./Badge.module.css";

export const Badge = ({ children }) => {
  return (
    <div className={styles.badge}>
      <span className={styles.dot} />
      <span className={styles.text}>{children}</span>
    </div>
  );
};
