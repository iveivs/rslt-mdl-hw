import { useState } from "react";
import clsx from "clsx";
import styles from "./Input.module.css";

export function Input({
    label,
    icon,
    withAsterisk = false,
    description,
    type = "text",
    value = "",
    onChange,
    placeholder,
    radius = "md",
    size = "md",
    className,
    ...otherProps
}) {
    const [inputValue, setInputValue] = useState(value);

    const handleChange = (event) => {
        setInputValue(event.target.value);
        onChange?.(event);
    };

    return (
        <div className={styles.wrapper}>
            {label && (
                <label className={styles.label}>
                    {label}
                    {withAsterisk && <span className={styles.asterisk}>*</span>}
                </label>
            )}

            {description && (
                <div className={styles.description}>{description}</div>
            )}

            <div className={styles.inputWrapper}>
                {icon && <span className={styles.icon}>{icon}</span>}
                <input
                    type={type}
                    value={inputValue}
                    onChange={handleChange}
                    placeholder={placeholder}
                    className={clsx(
                        styles.input,
                        styles[`radius-${radius}`],
                        styles[`size-${size}`],
                        className
                    )}
                    {...otherProps}
                />
            </div>
        </div>
    );
}
