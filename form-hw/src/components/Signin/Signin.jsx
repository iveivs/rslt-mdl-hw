import { useState } from "react";
import { Input } from "../Input/Input";
import styles from "./Signin.module.css";

export function Signin({ onSubmit }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ email, password });
    };
    return (
        <form onSubmit={handleSubmit} className={styles.container}>
            <Input
                type="email"
                label="Email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Введите email"
                withAsterisk
            />
            <Input
                label="Пароль"
                name="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Введите пароль"
                withAsterisk
            />
            <button className={styles.button} type="submit">Войти</button>
        </form>
    );
}
