import { useState } from "react";
import styles from "./AuthUI.module.css";
import AuthForm from "../../molecules/AuthForm";
import useAuthStore from "../../../store/useAuthStore";
import { EventBus } from "../../../game/EventBus"; 
import BackButton from "../../atoms/BackButton/BackButton";

export default function AuthUI({ onBack, onSuccess }) {
    const [mode, setMode] = useState("login");
    const { login, register, isLoading, error, clearError } = useAuthStore();

    const handleSubmit = async ({ username, email, password }) => {
        EventBus.emit('user-interacted'); 
        
        clearError();
        const success = mode === "register"
                ? await register(username, email, password)
                : await login(email, password);

        if (success) onSuccess?.();
    };

    const handleToggle = () => {
        EventBus.emit('user-interacted'); 
        clearError();
        setMode(mode === "login" ? "register" : "login");
    };

        return (
        <main className={styles.root}>
            <div className={styles.grid} aria-hidden="true" />
            <div className={styles.scanlines} aria-hidden="true" />

            <BackButton onBack={onBack} />

            <section className={styles.card} aria-labelledby="auth-heading">
                <h1 className={styles.title}>
                    CODE<span>FIGHTERS</span>
                </h1>
                <h2 id="auth-heading" className={styles.subtitle}>
                    {mode === "login"
                        ? "// ACCEDE A TU CUENTA"
                        : "// CREA TU CUENTA"}
                </h2>

                <AuthForm
                    mode={mode}
                    onSubmit={handleSubmit}
                    onToggle={handleToggle}
                    isLoading={isLoading}
                    error={error}
                />
            </section>
        </main>
    );
}
