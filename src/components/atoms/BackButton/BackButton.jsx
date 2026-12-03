import styles from "./BackButton.module.css";

function BackButton({ onBack }) {
    return (
        <button type="button" className={styles.backBtn} onClick={onBack}>
            <span aria-hidden="true">←</span> BACK
        </button>
    );
}

export default BackButton;