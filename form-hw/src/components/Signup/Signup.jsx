import { useState } from "react";
import { Input } from "../Input/Input";
import styles from "./Signup.module.css";

export function Signup({ onSubmit }) {
    const [formData, setFormData] = useState({
        name: "",
        nickname: "",
        email: "",
        gender: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form className={styles.container} onSubmit={handleSubmit}>
            <Input
                label="Имя"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Введите своё имя"
            />
            <Input
                label="Ник"
                name="nickname"
                value={formData.nickname}
                onChange={handleChange}
                icon="@" 
                placeholder="Введите свой никнейм"
                className={styles.inputLeftPadding}
            />
            <Input
                label="Почта"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
            />

            <div className={styles.radioGroup}>
                <span className={styles.radioLabelText}>Пол:</span>
                <label className={styles.radioLabel}>
                    <input
                        type="radio"
                        name="gender"
                        value="male"
                        checked={formData.gender === "male"}
                        onChange={handleChange}
                    />
                    Мужской
                </label>
                <label className={styles.radioLabel}>
                    <input
                        type="radio"
                        name="gender"
                        value="female"
                        checked={formData.gender === "female"}
                        onChange={handleChange}
                    />
                    Женский
                </label>
            </div>

            <Input
                label="Пароль"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
            />
            <Input
                label="Повторить пароль"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
            />

            <button type="submit" className={styles.button}>
                Зарегистрироваться
            </button>
        </form>
    );
}


