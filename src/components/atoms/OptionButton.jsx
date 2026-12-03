import styles from "../organisms/CharacterEditor/CharacterEditor.module.css";

export default function OptionButton({ label, active, onClick }) {
    return (
        <button
            type="button"
            className={`${styles.optionBtn} ${active ? styles.optionBtnActive : ""}`}
            onClick={onClick}
            aria-pressed={active}
        >
            {label}
        </button>
    );
}