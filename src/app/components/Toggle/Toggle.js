import styles from "./Toggle.module.scss";

const Toggle = ({ isChecked = false, setIsChecked = () => {} }) => {
  const handleToggle = () => {
    setIsChecked(!isChecked);
  };
  return (
    <>
      <div className={`${styles.toggler} ${isChecked ? styles.active : ""}`}>
        <input
          id="toggler-1"
          name="toggler-1"
          type="checkbox"
          value="1"
          checked={isChecked}
          onChange={handleToggle}
        />
        <label htmlFor="toggler-1">
          <svg
            className={styles["toggler-on"]}
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 130.2 130.2"
          >
            <polyline
              className={`${styles.path} ${styles.check}`}
              points="100.2,40.2 51.5,88.8 29.8,67.5"
            ></polyline>
          </svg>
          <svg
            className={styles["toggler-off"]}
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 130.2 130.2"
          >
            <line className={`${styles.path} ${styles.line}`} x1="34.4" y1="34.4" x2="95.8" y2="95.8"></line>
            <line className={`${styles.path} ${styles.line}`} x1="95.8" y1="34.4" x2="34.4" y2="95.8"></line>
          </svg>
        </label>
      </div>
    </>
  );
};
export default Toggle;
