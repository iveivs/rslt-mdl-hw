import { useParams, useNavigate } from "react-router-dom";
import episodes from "../../../data/episode.json";
import styles from "./EpisodeItem.module.css";

export function EpisodeItem() {
    const { id } = useParams();
    const navigate = useNavigate();
    const episod = episodes.find((c) => c.id.toString() === id);

    if (!episod) {
        return <p>Эпизод не найден</p>;
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>{episod.name}</h1>
            <p className={styles.text}>
                <span className={styles.label}>Air date:</span> {episod.air_date}
            </p>
            <p className={styles.text}>
                <span className={styles.label}>Created:</span>{" "}
                {new Date(episod.created).toLocaleDateString()}
            </p>
            <button
                className={styles.backButton}
                onClick={() => navigate("/episodes")}
            >
                ← Go Back
            </button>
        </div>
    );
}
