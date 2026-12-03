import { useId } from "react";
import styles from "../organisms/Auth/AuthUI.module.css";

export default function AuthField({
    label,
    type,
    placeholder,
    value,
    onChange,
    required,
    minLength,
    maxLength,
}) {
    const id = useId();
    return (
        <div className={styles.field}>
            <label className={styles.label} htmlFor={id}>
                {label}
            </label>
            <input
                id={id}
                className={styles.input}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
                minLength={minLength}
                maxLength={maxLength}
            />
        </div>
    );
}