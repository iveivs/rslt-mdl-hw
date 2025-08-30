import { Link } from "react-router-dom";
import styles from "./NotFoundPage.module.css";

export function NotFoundPage() {
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>404</h1>
            <p className={styles.text}>Oops! This page does not exist.</p>
            <Link to="/" className={styles.button}>
                ← Back to Home
            </Link>
        </div>
    );
}

