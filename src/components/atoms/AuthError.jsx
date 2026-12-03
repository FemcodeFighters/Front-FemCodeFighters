import styles from "../organisms/Auth/AuthUI.module.css";

export default function AuthError({ message }) {
    if (!message) return null;
    return (
        <div className={styles.error} role="alert">
            <span aria-hidden="true">⚠</span> {message}
        </div>
    );
}