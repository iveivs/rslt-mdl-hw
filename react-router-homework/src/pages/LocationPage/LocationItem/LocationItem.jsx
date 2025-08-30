import { useParams, Link } from "react-router-dom";
import locationsData from "../../../data/location.json";
import styles from "./LocationItem.module.css";

export function LocationItem() {
    const { id } = useParams();
    const location = locationsData.find((loc) => loc.id.toString() === id);

    if (!location) {
        return <p>Локация не найдена</p>;
    }

    return (
        <div className={styles.card}>
            <h2 className={styles.title}>{location.name}</h2>
            <p>
                <strong>Type:</strong> {location.type}
            </p>
            <p>
                <strong>Dimension:</strong> {location.dimension}
            </p>
            <p>
                <strong>Created:</strong>{" "}
                {new Date(location.created).toLocaleDateString()}
            </p>

            <Link to="/locations" className={styles.button}>
                ← Go Back
            </Link>
        </div>
    );
}
